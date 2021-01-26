<?php
class AssetsPath
{
    /**
    * Get the path to a versioned Mix file.
    *
    * @param string $path
    * @param string $manifestDirectory
    * @return string
    *
    * @throws \Exception
    */

    private $_manifestDirectory;

    public function __construct($manifestDirectory = '') {
        $this->_manifestDirectory = $manifestDirectory;

        function myCustomErrorHandler(int $errNo, string $errMsg, string $file, int $line) {
            echo "Wow my custom error handler got #[$errNo] occurred in [$file] at line [$line]: [$errMsg]";
        }
        set_error_handler('myCustomErrorHandler');
    }

    private function startsWith($haystack, $needle)
    {
         $length = strlen($needle);
         return (substr($haystack, 0, $length) === $needle);
    }

    public function getPath($path) {
        try{
            static $manifest;
            $publicFolder = '/public';
            $rootPath = $_SERVER['DOCUMENT_ROOT'];
            $publicPath = $rootPath . $publicFolder;
            $manifestDirectory = $this->_manifestDirectory;

            if ($manifestDirectory && ! $this->startsWith($manifestDirectory, '/')) {
                $manifestDirectory = "/{$manifestDirectory}";
            }
            if (! $manifest) {
                if (! file_exists($manifestPath = ($rootPath . $manifestDirectory.'/asset-manifest.json') )) {
                    throw new Exception('The Mix manifest does not exist.');
                }
                $manifest = json_decode(file_get_contents($manifestPath), true);
            }
            if (! array_key_exists($path, $manifest['files'])) {
                throw new Exception(
                    "Unable to locate Mix file: {$path}. Please check your ".
                    'webpack.mix.js output paths and try again.'
                );
            }
            $path = file_exists($publicPath . ($manifestDirectory.'/hot'))
                        ? "http://localhost:8080{$manifest['files'][$path]}"
                        : $manifestDirectory.$manifest['files'][$path];
            echo $path;
        } catch(Throwable $e) {
            echo 'And my error is: ' . $e->getMessage();
        }
    }
}
