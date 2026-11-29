<?php

/**
 * SPDX-FileCopyrightText: 2024 CAD Viewer Contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

declare(strict_types=1);

namespace OCA\CadViewer\AppInfo;

use OCA\CadViewer\Listener\DeleteThumbnail;
use OCA\CadViewer\Listener\LoadViewer;
use OCA\CadViewer\Preview\CadPreviewProvider;
use OCA\Files\Event\LoadAdditionalScriptsEvent;
use OCP\AppFramework\App;
use OCP\AppFramework\Bootstrap\IBootContext;
use OCP\AppFramework\Bootstrap\IBootstrap;
use OCP\AppFramework\Bootstrap\IRegistrationContext;
use OCP\AppFramework\Http\Events\BeforeTemplateRenderedEvent;
use OCP\Files\Events\Node\BeforeNodeDeletedEvent;
use OCP\Files\Events\Node\NodeDeletedEvent;

class Application extends App implements IBootstrap
{
    public const APP_ID = 'cad_viewer';
    public const CANONICAL_DWG_MIME = 'application/dwg';
    public const CANONICAL_DXF_MIME = 'image/vnd.dxf';

    /**
     * CDN the viewer library loads its fonts (and drawing templates) from.
     *
     * The library defaults its resource base URL to
     * `https://cdn.jsdelivr.net/gh/mlightcad/cad-data`, which the app does not
     * override. Both the viewer page and its MTEXT worker fetch from it, and
     * Nextcloud's default Content-Security-Policy only allows connections to
     * 'self', so both need this origin in `connect-src`.
     */
    public const VIEWER_RESOURCE_CDN = 'https://cdn.jsdelivr.net';

    /**
     * Largest drawing the viewer loads, in bytes.
     *
     * Shared by the API that streams files and the start page, so a listed
     * drawing is always one the viewer will open.
     */
    public const MAX_FILE_SIZE = 50 * 1024 * 1024;

    public const MIME_TYPES = [
        'application/acad' => 'dwg',
        'application/autocad_dwg' => 'dwg',
        self::CANONICAL_DWG_MIME => 'dwg',
        'application/x-autocad' => 'dwg',
        'application/x-dwg' => 'dwg',
        'image/vnd.dwg' => 'dwg',
        'image/vnd.dxf' => 'dxf',
        'application/dxf' => 'dxf',
        'application/x-dxf' => 'dxf',
        'image/x-dxf' => 'dxf',
    ];

    public const MIME_TYPE_ALIASES = [
        'application/acad' => self::CANONICAL_DWG_MIME,
        'application/autocad_dwg' => self::CANONICAL_DWG_MIME,
        'application/x-autocad' => self::CANONICAL_DWG_MIME,
        'application/x-dwg' => self::CANONICAL_DWG_MIME,
        'image/vnd.dwg' => self::CANONICAL_DWG_MIME,
    ];

    /**
     * Initializes the Cad Viewer app.
     */
    public function __construct()
    {
        parent::__construct(self::APP_ID);
    }

    /**
     * Registers the viewer listener for template rendering events.
     *
     * @param IRegistrationContext $context The app registration context.
     *
     * @return void
     */
    #[\Override]
    public function register(IRegistrationContext $context): void
    {
        // Inject the file action / init script on the Files app and on the
        // app's own pages. Public share pages are skipped: the viewer and its
        // file API require a logged-in user.
        $context->registerEventListener(LoadAdditionalScriptsEvent::class, LoadViewer::class);
        $context->registerEventListener(
            BeforeTemplateRenderedEvent::class,
            LoadViewer::class
        );

        // Serve CAD thumbnails the browser viewer has rendered and uploaded.
        $context->registerPreviewProvider(
            CadPreviewProvider::class,
            CadPreviewProvider::MIME_TYPE_REGEX
        );

        // Drop cached thumbnails when their drawing is deleted. The "before"
        // event is also handled, because a folder deletion reports only the
        // folder itself and the drawings inside it must be found first.
        $context->registerEventListener(NodeDeletedEvent::class, DeleteThumbnail::class);
        $context->registerEventListener(BeforeNodeDeletedEvent::class, DeleteThumbnail::class);
    }

    /**
     * Boots the app and registers the DWG/DXF MIME types at runtime.
     *
     * @param IBootContext $context The boot context.
     *
     * @return void
     */
    #[\Override]
    public function boot(IBootContext $context): void
    {
        // The repair step writes the mappings to the config files; this covers
        // setups where the config directory is not writable.
        $context->injectFn(function (\OCP\Files\IMimeTypeDetector $detector): void {
            if (!method_exists($detector, 'registerType')) {
                return;
            }
            // getAllMappings() must be called first: it forces the detector to
            // load the default mappings, which would otherwise be skipped
            // because registerType() marks the mapping table as initialized.
            $detector->getAllMappings();
            $detector->registerType('dwg', self::CANONICAL_DWG_MIME);
            $detector->registerType('dxf', self::CANONICAL_DXF_MIME);
        });
    }
}
