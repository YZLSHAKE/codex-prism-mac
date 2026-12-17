// Local macOS publisher · GPL-3.0-only · 2026-12-17
import Foundation
import Security
import CryptoKit

func fail(_ reason: String) -> Never {
    FileHandle.standardError.write(Data((reason + "\n").utf8))
    exit(1)
}

guard CommandLine.arguments.count == 2 else { fail("Expected init or sign") }
let action = CommandLine.arguments[1]
let tag = Data("com.github.yzlshake.codex-prism-mac.ui.v1".utf8)
let query: [CFString: Any] = [
    kSecClass: kSecClassKey, kSecAttrKeyType: kSecAttrKeyTypeECSECPrimeRandom,
    kSecAttrKeyClass: kSecAttrKeyClassPrivate, kSecAttrApplicationTag: tag,
    kSecReturnRef: true
]
var item: CFTypeRef?
let status = SecItemCopyMatching(query as CFDictionary, &item)
var error: Unmanaged<CFError>?
let key: SecKey
if status == errSecItemNotFound && action == "init" {
    let attributes: [CFString: Any] = [
        kSecAttrKeyType: kSecAttrKeyTypeECSECPrimeRandom, kSecAttrKeySizeInBits: 256,
        kSecPrivateKeyAttrs: [
            kSecAttrIsPermanent: true, kSecAttrApplicationTag: tag,
            kSecAttrLabel: "Codex Prism Mac UI Publisher", kSecAttrIsExtractable: false
        ] as [CFString: Any]
    ]
    guard let newKey = SecKeyCreateRandomKey(attributes as CFDictionary, &error) else {
        fail("Key generation failed: \(String(describing: error?.takeRetainedValue()))")
    }
    key = newKey
} else if status == errSecSuccess {
    key = item as! SecKey
} else {
    fail("Publisher key unavailable (\(status))")
}
switch action {
case "init":
    guard let pub = SecKeyCopyPublicKey(key),
          let bytes = SecKeyCopyExternalRepresentation(pub, &error) else { fail("No public key") }
    print((bytes as Data).base64EncodedString())
case "sign":
    let data = FileHandle.standardInput.readDataToEndOfFile()
    guard !data.isEmpty, let der = SecKeyCreateSignature(key, .ecdsaSignatureMessageX962SHA256, data as CFData, &error),
          let signature = try? P256.Signing.ECDSASignature(derRepresentation: der as Data)
        else { fail("Signature failed") }
    print(signature.rawRepresentation.base64EncodedString())
default: fail("Expected init or sign")
}
