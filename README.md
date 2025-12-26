# apk-debug-patcher
CLI tool to patch Android APK manifests: enables debuggable and allowBackup flags for security research and testing.

## Simple Algorithm

<center>

An input APK is processed by iBotPeaches/apktool to extract class.dex files and the binary AndroidManifest.xml. These files are modified by WindySha/ManifestEditor and passed back to iBotPeaches/apktool for recompilation. The resulting APK is then signed using patrickfav/uber-apk-signer to produce a final, ready-to-install APK.

![flowchart](./assets/diagram.png)
</center>

## ⚠️ Disclaimer
This tool is intended for security research and local testing purposes only. The author is not responsible for any misuse of this software. Please respect the intellectual property rights of application developers.

## Usage

### Automated

TODO (the reason why this package created itself)

### Manually

```sh
echo "[apk-debug-patcher] Downloading JAR files"

mkdir -p ./jars
wget --output-document="./jars/apktool.jar" https://bitbucket.org/iBotPeaches/apktool/downloads/apktool_2.12.1.jar
wget --output-document="./jars/manifest-editor.jar" https://github.com/WindySha/ManifestEditor/releases/download/v2.0/ManifestEditor-2.0.jar
wget --output-document="./jars/uber-apk-signer.jar" https://github.com/patrickfav/uber-apk-signer/releases/download/v1.3.0/uber-apk-signer-1.3.0.jar

echo "[apk-debug-patcher] Make sure JAR files successfully works in your system"

# really basic check with --help
java -jar ./jars/apktool.jar
java -jar ./jars/manifest-editor.jar -h
java -jar ./jars/uber-apk-signer.jar -h

echo "[apk-debug-patcher] Decompile your APK through APKTool"

java -jar ./jars/apktool.jar decode ./com.example.application.apk --no-src --force --no-res

echo "[apk-debug-patcher] Remove unpatched APK file"

rm com.example.application.apk

echo "[apk-debug-patcher] Make app debuggable & backup'able through ManifestEditor"

java -jar ./jars/manifest-editor.jar ./com.example.application/AndroidManifest.xml -d 1 -aa android-allowBackup:true
rm ./com.example.application/AndroidManifest.xml
mv ./com.example.application/AndroidManifest-new.xml ./com.example.application/AndroidManifest.xml

echo "[apk-debug-patcher] Bundle application"

java -jar ./jars/apktool.jar build ./com.example.application -o com.example.application.apk

echo "[apk-debug-patcher] Remove com.example.application folder"

rm -rf ./com.example.application

echo "[apk-debug-patcher] Sign the application through uber-apk-signer"

java -jar ./jars/uber-apk-signer.jar -a com.example.application.apk --out ./result

echo "
Done! You can install APK on your phone. If you experencied problems, try to install APK through ADB because it gives more detailed information about the installation problem."
```

### Docker

TODO

<!-- - Clone this repository. Open terminal inside repository folder.
- Copy APK file to the root of the repository, rename it to `com.example.application.apk`
- Build image

```sh
docker build -t apk-debug-patcher .
```

- Run patcher container
```sh
docker run --rm -v "$(pwd)/output:/app/result" apk-debug-patcher
``` -->
