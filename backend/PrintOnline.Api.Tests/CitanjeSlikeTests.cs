using System.Text;
using ImageMagick;
using PrintOnline.Api.Files;

namespace PrintOnline.Api.Tests;

public class CitanjeSlikeTests
{
    // Redom: format koji pravimo, isti format po našem enumu, boje u fajlu, očekivane boje.
    [Theory]
    [InlineData(MagickFormat.Jpeg, DozvoljeniFormat.Jpg, ColorSpace.sRGB, ProstorBoja.Rgb)]
    [InlineData(MagickFormat.Jpeg, DozvoljeniFormat.Jpg, ColorSpace.CMYK, ProstorBoja.Cmyk)]
    [InlineData(MagickFormat.Jpeg, DozvoljeniFormat.Jpg, ColorSpace.Gray, ProstorBoja.SivaSkala)]
    [InlineData(MagickFormat.Png, DozvoljeniFormat.Png, ColorSpace.sRGB, ProstorBoja.Rgb)]
    [InlineData(MagickFormat.Png, DozvoljeniFormat.Png, ColorSpace.Gray, ProstorBoja.SivaSkala)]
    [InlineData(MagickFormat.Tiff, DozvoljeniFormat.Tiff, ColorSpace.sRGB, ProstorBoja.Rgb)]
    [InlineData(MagickFormat.Tiff, DozvoljeniFormat.Tiff, ColorSpace.CMYK, ProstorBoja.Cmyk)]
    [InlineData(MagickFormat.Tiff, DozvoljeniFormat.Tiff, ColorSpace.Lab, ProstorBoja.Drugo)]
    [InlineData(MagickFormat.Psd, DozvoljeniFormat.Psd, ColorSpace.sRGB, ProstorBoja.Rgb)]
    [InlineData(MagickFormat.Psd, DozvoljeniFormat.Psd, ColorSpace.CMYK, ProstorBoja.Cmyk)]
    public void Procitaj_Slika_VracaMereIBoje(
        MagickFormat formatFajla, DozvoljeniFormat format, ColorSpace prostorUFajlu, ProstorBoja ocekivaneBoje)
    {
        // Pravimo pravu sliku od 400 x 200 piksela u privremenom fajlu.
        var putanja = Path.GetTempFileName();
        using var slika = new MagickImage(MagickColors.Red, 400, 200);
        slika.ColorSpace = prostorUFajlu;
        slika.Write(putanja, formatFajla);

        var podaci = CitanjeSlike.Procitaj(putanja, format);
        File.Delete(putanja);

        Assert.NotNull(podaci);
        Assert.Equal(400, podaci.SirinaPx);
        Assert.Equal(200, podaci.VisinaPx);
        Assert.Equal(ocekivaneBoje, podaci.Boje);
    }

    [Fact]
    public void Procitaj_PsdSaSlojevima_VracaMereCelogDokumenta()
    {
        var putanja = Path.GetTempFileName();

        // U PSD-u je prva slika ceo dokument, a ostale su slojevi.
        using var slike = new MagickImageCollection();
        slike.Add(new MagickImage(MagickColors.Red, 400, 200));
        slike.Add(new MagickImage(MagickColors.Red, 400, 200));
        slike.Add(new MagickImage(MagickColors.Blue, 100, 50));
        slike.Write(putanja, MagickFormat.Psd);

        var podaci = CitanjeSlike.Procitaj(putanja, DozvoljeniFormat.Psd);
        File.Delete(putanja);

        Assert.NotNull(podaci);
        Assert.Equal(400, podaci.SirinaPx);
        Assert.Equal(200, podaci.VisinaPx);
    }

    // Svaki fajl počinje kao taj format, a dalje je običan tekst.
    [Theory]
    [InlineData(DozvoljeniFormat.Jpg, new byte[] { 0xFF, 0xD8, 0xFF })]
    [InlineData(DozvoljeniFormat.Png, new byte[] { 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A })]
    [InlineData(DozvoljeniFormat.Tiff, new byte[] { 0x49, 0x49, 0x2A, 0x00 })]
    [InlineData(DozvoljeniFormat.Psd, new byte[] { 0x38, 0x42, 0x50, 0x53 })]
    public void Procitaj_OstecenFajl_VracaNull(DozvoljeniFormat format, byte[] potpis)
    {
        var putanja = Path.GetTempFileName();
        var smece = Encoding.ASCII.GetBytes("ovo nije slika");
        File.WriteAllBytes(putanja, potpis.Concat(smece).ToArray());

        var podaci = CitanjeSlike.Procitaj(putanja, format);
        File.Delete(putanja);

        Assert.Null(podaci);
    }

    [Fact]
    public void Procitaj_PngProsledjenKaoJpg_VracaNull()
    {
        var putanja = Path.GetTempFileName();
        using var slika = new MagickImage(MagickColors.Red, 400, 200);
        slika.Write(putanja, MagickFormat.Png);

        var podaci = CitanjeSlike.Procitaj(putanja, DozvoljeniFormat.Jpg);
        File.Delete(putanja);

        Assert.Null(podaci);
    }

    // PDF čita druga biblioteka, pa je ovakav poziv greška u našem kodu.
    [Fact]
    public void Procitaj_Pdf_BacaGresku()
    {
        Assert.Throws<ArgumentException>(() => CitanjeSlike.Procitaj("fajl.pdf", DozvoljeniFormat.Pdf));
    }
}
