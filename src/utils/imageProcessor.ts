export type CameraStyle =
  | "Original"
  | "Bloom"
  | "Digicam"
  | "Vintage"
  | "Noir";

type ProcessOptions = {
  filter: CameraStyle;
  beauty: boolean;
};

export async function processImage(
  imageSrc: string,
  options: ProcessOptions
): Promise<string> {
  return new Promise((resolve) => {
    const image = new Image();

    image.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        resolve(imageSrc);
        return;
      }

      canvas.width = image.width;
      canvas.height = image.height;

      //--------------------------------
      // DRAW IMAGE
      //--------------------------------

      ctx.drawImage(
        image,
        0,
        0,
        canvas.width,
        canvas.height
      );

      //--------------------------------
      // PIXEL DATA
      //--------------------------------

      const imgData = ctx.getImageData(
        0,
        0,
        canvas.width,
        canvas.height
      );

      const pixels = imgData.data;

      //--------------------------------
// BEAUTY
//--------------------------------

if (options.beauty) {

  for (let i = 0; i < pixels.length; i += 4) {

    let r = pixels[i];
    let g = pixels[i + 1];
    let b = pixels[i + 2];

    // Brighten
    r += 8;
    g += 8;
    b += 8;

    // Warm skin
    r *= 1.02;
    b *= 0.98;

    // Softer contrast
    r = adjustContrast(r,0.97);
    g = adjustContrast(g,0.97);
    b = adjustContrast(b,0.97);

   pixels[i]=sharpenPixel(r);
pixels[i+1]=sharpenPixel(g);
pixels[i+2]=sharpenPixel(b);
  }

}

      //--------------------------------
      // FILTERS
      //--------------------------------

      switch (options.filter) {

        case "Bloom":
          bloomFilter(pixels);
          break;

        case "Digicam":
          digicamFilter(pixels);
          break;

        case "Vintage":
          vintageFilter(pixels);
          break;

        case "Noir":
          noirFilter(pixels);
          break;

        default:
          break;

      }

      ctx.putImageData(imgData, 0, 0);

      resolve(
  canvas.toDataURL("image/jpeg", 0.95)
);
    };

    image.src = imageSrc;
  });
}

function bloomFilter(data: Uint8ClampedArray) {

  for (let i = 0; i < data.length; i += 4) {

    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    // Warm tones
    r *= 1.08;
    g *= 1.03;
    b *= 0.95;

    // Lift brightness
    r += 12;
    g += 10;
    b += 8;

    // Soft contrast
    r = adjustContrast(r, 0.95);
    g = adjustContrast(g, 0.95);
    b = adjustContrast(b, 0.95);

    data[i] = clamp(r);
    data[i + 1] = clamp(g);
    data[i + 2] = clamp(b);

  }

addGlow(data,12);
addGrain(data,1.5);
}

function digicamFilter(data: Uint8ClampedArray) {

  for (let i = 0; i < data.length; i += 4) {

    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    // Cooler white balance
    b *= 1.12;
    r *= 0.95;

    // Punchy contrast
    r = adjustContrast(r,1.18);
    g = adjustContrast(g,1.18);
    b = adjustContrast(b,1.18);

    // Vibrance
    const avg=(r+g+b)/3;

    r=avg+(r-avg)*1.18;
    g=avg+(g-avg)*1.18;
    b=avg+(b-avg)*1.18;

    data[i]=clamp(r);
    data[i+1]=clamp(g);
    data[i+2]=clamp(b);

  }

  addGlow(data,2);
addGrain(data,4);
}

function vintageFilter(data: Uint8ClampedArray) {
  for (let i = 0; i < data.length; i += 4) {

    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    const tr = 0.393 * r + 0.769 * g + 0.189 * b;
    const tg = 0.349 * r + 0.686 * g + 0.168 * b;
    const tb = 0.272 * r + 0.534 * g + 0.131 * b;

    r = tr * 0.95;
    g = tg * 0.92;
    b = tb * 0.85;

    r += 8;
    g += 5;

    data[i] = Math.min(255, r);
    data[i + 1] = Math.min(255, g);
    data[i + 2] = Math.min(255, b);
  }
  addGlow(data,4);
addGrain(data,8);
}

function noirFilter(data: Uint8ClampedArray) {
  for (let i = 0; i < data.length; i += 4) {

    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    // Proper luminance
    let gray =
      0.299 * r +
      0.587 * g +
      0.114 * b;

    // Increase contrast
    gray = (gray - 128) * 1.35 + 128;

    gray = Math.max(0, Math.min(255, gray));

    data[i] = gray;
    data[i + 1] = gray;
    data[i + 2] = gray;
  }
  addGrain(data, 6);
}

function adjustContrast(value: number, contrast: number) {
  return clamp((value - 128) * contrast + 128);
}

function clamp(value: number) {
  return Math.max(0, Math.min(255, value));
}

function addGrain(
  data: Uint8ClampedArray,
  amount: number
) {
  for (let i = 0; i < data.length; i += 4) {

    const grain =
      (Math.random() - 0.5) * amount;

    data[i] = clamp(data[i] + grain);
    data[i + 1] = clamp(data[i + 1] + grain);
    data[i + 2] = clamp(data[i + 2] + grain);

  }
}

function addGlow(
  data: Uint8ClampedArray,
  strength: number
) {
  for (let i = 0; i < data.length; i += 4) {

    const brightness =
      (data[i] + data[i + 1] + data[i + 2]) / 3;

    if (brightness > 180) {

      data[i] = clamp(data[i] + strength);
      data[i + 1] = clamp(data[i + 1] + strength);
      data[i + 2] = clamp(data[i + 2] + strength);

    }

  }
}

function sharpenPixel(
  value:number
){
    return clamp(
        value*1.08
    );
}