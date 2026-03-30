namespace DemoMN.Domain.Entities;

public class HesabinNovuData
{
   private static readonly Guid HesablaşmaId = Guid.Parse("2917754d-7705-4f72-a692-b2d007e7166f");
   private static readonly Guid DepozitId = Guid.Parse("c7057e72-c2d0-48d2-b8b5-1ea9c4ea0b1d");
   private static readonly Guid SairId = Guid.Parse("2872d11e-edca-422f-b121-c58a55608957");
   private static readonly Guid AkreditivId = Guid.Parse("2793b627-1175-4f98-8d0f-cdc4f776615e");
    public static readonly List<HesabinNovu> HesabinNovus =
[
         new(HesablaşmaId,"Hesablaşma"), 
         new(DepozitId,"Depozit"), 
         new(SairId,"Sair"), 
         new(AkreditivId,"Akreditiv"), 
];
}
