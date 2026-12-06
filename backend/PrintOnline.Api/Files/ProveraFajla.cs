using System.Text;

namespace PrintOnline.Api.Files;

public static class ProveraFajla
{
    // Prepoznaje format po prvim bajtovima fajla. Vraća null ako format ne primamo.
    public static DozvoljeniFormat? PrepoznajFormat(byte[] pocetakFajla)
    {
        var jpgPotpis = new byte[] { 0xFF, 0xD8, 0xFF };
        var pngPotpis = new byte[] { 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A };
        var tiffPotpisII = new byte[] { 0x49, 0x49, 0x2A, 0x00 };
        var tiffPotpisMM = new byte[] { 0x4D, 0x4D, 0x00, 0x2A };
        var psdPotpis = Encoding.ASCII.GetBytes("8BPS");
        var pdfPotpis = Encoding.ASCII.GetBytes("%PDF-");

        if (PocinjeSa(pocetakFajla, jpgPotpis))
        {
            return DozvoljeniFormat.Jpg;
        }

        if (PocinjeSa(pocetakFajla, pngPotpis))
        {
            return DozvoljeniFormat.Png;
        }

        if (PocinjeSa(pocetakFajla, tiffPotpisII) || PocinjeSa(pocetakFajla, tiffPotpisMM))
        {
            return DozvoljeniFormat.Tiff;
        }

        if (PocinjeSa(pocetakFajla, psdPotpis))
        {
            return DozvoljeniFormat.Psd;
        }

        if (PocinjeSa(pocetakFajla, pdfPotpis))
        {
            return DozvoljeniFormat.Pdf;
        }

        return null;
    }

    // Vraća poruku za kupca ako veličina nije dozvoljena, a null ako je u redu.
    public static string? ProveriVelicinu(long velicinaUBajtovima)
    {
        // 200 MB, a 1 MB = 1024 x 1024 bajtova.
        long najvecaVelicina = 200 * 1024 * 1024;

        if (velicinaUBajtovima <= 0)
        {
            return "Fajl je prazan.";
        }

        if (velicinaUBajtovima > najvecaVelicina)
        {
            return "Fajl je veći od 200 MB.";
        }

        return null;
    }

    // Da li su prvi bajtovi fajla isti kao potpis.
    private static bool PocinjeSa(byte[] pocetakFajla, byte[] potpis)
    {
        // Bez ove provere bi kratak fajl izazvao grešku, jer bismo čitali bajt koji ne postoji.
        if (pocetakFajla.Length < potpis.Length)
        {
            return false;
        }

        for (int i = 0; i < potpis.Length; i++)
        {
            if (pocetakFajla[i] != potpis[i])
            {
                return false;
            }
        }

        return true;
    }
}
