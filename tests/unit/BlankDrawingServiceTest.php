<?php

/**
 * Cad Viewer BlankDrawingService test suite.
 *
 * @category Tests
 * @package  OCA\CadViewer\Tests\Unit
 * @license  https://www.gnu.org/licenses/agpl-3.0.html AGPL-3.0-or-later
 * @link     https://github.com/ashcoft/nextcloud-cad-viewer
 *
 * @covers \OCA\CadViewer\Service\BlankDrawingService
 */

declare(strict_types=1);

namespace OCA\CadViewer\Tests\Unit;

use OCA\CadViewer\Exception\NoUserSessionException;
use OCA\CadViewer\Service\BlankDrawingService;
use OCP\Files\File;
use OCP\Files\Folder;
use OCP\Files\IRootFolder;
use OCP\Files\NotPermittedException;
use OCP\IUser;
use OCP\IUserSession;
use PHPUnit\Framework\Attributes\AllowMockObjectsWithoutExpectations;
use PHPUnit\Framework\TestCase;

/**
 * Test suite for the blank drawing creation logic.
 */
#[AllowMockObjectsWithoutExpectations]
class BlankDrawingServiceTest extends TestCase
{
    /**
     * Build the service with a user folder double.
     *
     * @param array{0: string, 1: string|null}|null $written Receives the name
     *                                                      and content passed
     *                                                      to newFile().
     */
    private function service(?array &$written = null): BlankDrawingService
    {
        $user = $this->createMock(IUser::class);
        $user->method('getUID')->willReturn('alice');

        $userSession = $this->createMock(IUserSession::class);
        $userSession->method('getUser')->willReturn($user);

        $folder = $this->createMock(Folder::class);
        $folder->method('nodeExists')->willReturn(false);

        $file = $this->createMock(File::class);
        $file->method('getId')->willReturn(42);
        $folder->method('newFile')->willReturnCallback(
            static function (string $name, ?string $content = null) use (&$written, $file): File {
                $written = [$name, $content];

                return $file;
            },
        );

        $rootFolder = $this->createMock(IRootFolder::class);
        $rootFolder->method('getUserFolder')->with('alice')->willReturn($folder);

        return new BlankDrawingService($rootFolder, $userSession);
    }

    public function testNormalizeFallsBackToDefaultName(): void
    {
        $this->assertSame('Drawing.dxf', BlankDrawingService::normalizeFileName(''));
        $this->assertSame('Drawing.dxf', BlankDrawingService::normalizeFileName('   '));
        $this->assertSame('Drawing.dxf', BlankDrawingService::normalizeFileName(' . '));
    }

    public function testNormalizeAddsDxfExtensionAndDropsGivenCadExtension(): void
    {
        $this->assertSame('plan.dxf', BlankDrawingService::normalizeFileName('plan'));
        $this->assertSame('plan.dxf', BlankDrawingService::normalizeFileName('plan.dwg'));
        $this->assertSame('PLAN.dxf', BlankDrawingService::normalizeFileName('PLAN.DXF'));
    }

    public function testNormalizeStripsPathSeparatorsAndInvalidCharacters(): void
    {
        $this->assertSame('a-b-c.dxf', BlankDrawingService::normalizeFileName('a/b\\c'));
        $this->assertSame('what.dxf', BlankDrawingService::normalizeFileName('what?'));
    }

    public function testNormalizeKeepsUnicodeNames(): void
    {
        $this->assertSame('Grundriss für Küche.dxf', BlankDrawingService::normalizeFileName('Grundriss für Küche'));
    }

    public function testNormalizeTruncatesVeryLongNames(): void
    {
        $name = BlankDrawingService::normalizeFileName(str_repeat('a', 500));

        // 120 bytes of the name plus the ".dxf" extension.
        $this->assertSame(124, strlen($name));
        $this->assertStringEndsWith('.dxf', $name);
    }

    public function testNormalizeLimitsMultibyteNamesByBytes(): void
    {
        $name = BlankDrawingService::normalizeFileName(str_repeat('測', 100));

        $this->assertLessThanOrEqual(124, strlen($name));
        $this->assertTrue(mb_check_encoding($name, 'UTF-8'));
        $this->assertStringEndsWith('.dxf', $name);
    }

    public function testCreateRequiresAUserSession(): void
    {
        $userSession = $this->createMock(IUserSession::class);
        $userSession->method('getUser')->willReturn(null);

        $service = new BlankDrawingService($this->createMock(IRootFolder::class), $userSession);

        $this->expectException(NoUserSessionException::class);
        $service->create();
    }

    public function testCreateWritesBlankDxf(): void
    {
        $written = null;
        $file = $this->service($written)->create('');

        $this->assertInstanceOf(File::class, $file);
        $this->assertSame(42, $file->getId());

        $this->assertNotNull($written);
        [$name, $content] = $written;
        $this->assertSame('Drawing.dxf', $name);
        $this->assertStringStartsWith("0\nSECTION", (string) $content);
        $this->assertStringContainsString('ENTITIES', (string) $content);
        $this->assertStringEndsWith("EOF\n", (string) $content);
    }

    public function testCreateNeverOverwritesAnExistingDrawing(): void
    {
        $user = $this->createMock(IUser::class);
        $user->method('getUID')->willReturn('alice');

        $userSession = $this->createMock(IUserSession::class);
        $userSession->method('getUser')->willReturn($user);

        $folder = $this->createMock(Folder::class);
        $folder->expects($this->exactly(2))
            ->method('nodeExists')
            ->willReturnOnConsecutiveCalls(true, false);

        $file = $this->createMock(File::class);
        $folder->expects($this->once())
            ->method('newFile')
            ->with('Drawing (1).dxf', $this->stringContains('ENTITIES'))
            ->willReturn($file);

        $rootFolder = $this->createMock(IRootFolder::class);
        $rootFolder->method('getUserFolder')->willReturn($folder);

        $service = new BlankDrawingService($rootFolder, $userSession);
        $service->create('');
    }

    /**
     * A concurrent request can take the chosen name after the existence
     * check; the service must retry with the next free name.
     */
    public function testCreateRetriesWhenTheNameIsTakenConcurrently(): void
    {
        $user = $this->createMock(IUser::class);
        $user->method('getUID')->willReturn('alice');

        $userSession = $this->createMock(IUserSession::class);
        $userSession->method('getUser')->willReturn($user);

        $folder = $this->createMock(Folder::class);
        $folder->method('nodeExists')
            ->willReturnOnConsecutiveCalls(false, true, false);

        $file = $this->createMock(File::class);
        $file->method('getId')->willReturn(42);

        $names = [];
        $folder->method('newFile')->willReturnCallback(
            static function (string $name, ?string $content = null) use (&$names, $file): File {
                $names[] = $name;
                if (count($names) === 1) {
                    throw new NotPermittedException('Name taken');
                }

                return $file;
            },
        );

        $rootFolder = $this->createMock(IRootFolder::class);
        $rootFolder->method('getUserFolder')->willReturn($folder);

        $result = (new BlankDrawingService($rootFolder, $userSession))->create('');

        $this->assertSame($file, $result);
        $this->assertSame(['Drawing.dxf', 'Drawing (1).dxf'], $names);
    }
}
