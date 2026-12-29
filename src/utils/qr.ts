import QRCode from 'qrcode';

export async function generateQrSvg(payload: string, size = 160): Promise<string> {
  return QRCode.toString(payload, {
    type: 'svg',
    width: size,
    margin: 1,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#0B2B26',
      light: '#FFFFFF',
    },
  });
}
