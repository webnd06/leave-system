import {
    Html5Qrcode,
    Html5QrcodeSupportedFormats,
} from 'html5-qrcode'
export function useBarcodeScanner() {
    let scanner = null
    const startBarcodeScan =
        async (
            readerId,
            onSuccess
        ) => {
            scanner = new Html5Qrcode( readerId )
            await scanner.start(
                {
                    facingMode: 'environment'
                },
                {
                    fps: 20,
                    qrbox: {
                        width: 300,
                        height: 120
                    },
                    formatsToSupport: [
                        Html5QrcodeSupportedFormats.CODE_128,
                        Html5QrcodeSupportedFormats.CODE_39,
                        Html5QrcodeSupportedFormats.EAN_13,
                        Html5QrcodeSupportedFormats.UPC_A
                    ]
                },
                async (decodedText
                ) => {
                    await stopScan()
                    onSuccess(decodedText)
                },
                (error) => {
                    console.log(
                        error
                    )
                }
            )
        }
    const stopScan =
        async () => {
            if (scanner) {
                await scanner.stop()
                await scanner.clear()
                scanner = null
            }
        }
    return {
        startBarcodeScan,
        stopScan
    }
}