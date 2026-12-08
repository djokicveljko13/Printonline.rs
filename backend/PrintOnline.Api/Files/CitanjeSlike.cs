using ImageMagick;

namespace PrintOnline.Api.Files;

public static class CitanjeSlike
{
    // Čita zaglavlje JPG, PNG, TIFF ili PSD fajla. Vraća null ako fajl ne može da se pročita.
    // Format mora da bude onaj koji je PrepoznajFormat utvrdio iz prvih bajtova.
    public static PodaciSlike? Procitaj(string putanja, DozvoljeniFormat format)
    {
        // Biblioteci kažemo koji je format, da ne bi sama pogađala.
        var podesavanja = new MagickReadSettings { Format = PrevediFormat(format) };

        try
        {
            var info = new MagickImageInfo(putanja, podesavanja);

            return new PodaciSlike
            {
                SirinaPx = (int)info.Width,
                VisinaPx = (int)info.Height,
                Boje = PrevediBoje(info.ColorSpace)
            };
        }
        catch (MagickException)
        {
            // Biblioteka baca grešku kad je fajl oštećen.
            return null;
        }
    }

    // Naš format u format koji razume biblioteka.
    private static MagickFormat PrevediFormat(DozvoljeniFormat format)
    {
        if (format == DozvoljeniFormat.Jpg)
        {
            return MagickFormat.Jpeg;
        }

        if (format == DozvoljeniFormat.Png)
        {
            return MagickFormat.Png;
        }

        if (format == DozvoljeniFormat.Tiff)
        {
            return MagickFormat.Tiff;
        }

        if (format == DozvoljeniFormat.Psd)
        {
            return MagickFormat.Psd;
        }

        throw new ArgumentException("Magick.NET kod nas ne čita ovaj format: " + format);
    }

    // Biblioteka ima mnogo prostora boja, a nama trebaju samo četiri grupe.
    private static ProstorBoja PrevediBoje(ColorSpace prostor)
    {
        if (prostor == ColorSpace.CMYK)
        {
            return ProstorBoja.Cmyk;
        }

        if (prostor == ColorSpace.sRGB || prostor == ColorSpace.RGB)
        {
            return ProstorBoja.Rgb;
        }

        if (prostor == ColorSpace.Gray || prostor == ColorSpace.LinearGray)
        {
            return ProstorBoja.SivaSkala;
        }

        return ProstorBoja.Drugo;
    }
}
