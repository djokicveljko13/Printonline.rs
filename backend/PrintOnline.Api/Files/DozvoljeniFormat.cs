namespace PrintOnline.Api.Files;

// Formati fajlova koje primamo za štampu. Format se prepoznaje po prvim bajtovima, ne po imenu.
public enum DozvoljeniFormat
{
    Jpg,
    Png,
    Tiff,
    Psd,

    // Ovde spada i AI sačuvan sa "Create PDF Compatible File", jer počinje isto kao PDF.
    Pdf
}
