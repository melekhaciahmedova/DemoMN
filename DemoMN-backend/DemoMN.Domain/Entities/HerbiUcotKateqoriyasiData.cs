namespace DemoMN.Domain.Entities;

public class HerbiUcotKateqoriyasiData
{
   private static readonly Guid RəhbərlərId = Guid.Parse("a6afd859-2f1b-4e29-995f-e8b0f1b78219");
   private static readonly Guid MütəxəssislərId = Guid.Parse("3444b488-ca50-4246-89bd-9ff6e8c530ef");
   private static readonly Guid İşçilərId = Guid.Parse("f006b86c-baa0-4293-9821-b8980aec99c5");
   private static readonly Guid Digər_işçilərId = Guid.Parse("8c63180c-0828-4c46-91e2-4644ac6354e8");
    public static readonly List<HerbiUcotKateqoriyasi> HerbiUcotKateqoriyasis =
[
         new(RəhbərlərId,"Rəhbərlər"), 
         new(MütəxəssislərId,"Mütəxəssislər"), 
         new(İşçilərId,"İşçilər"), 
         new(Digər_işçilərId,"Digər işçilər"), 
];
}
