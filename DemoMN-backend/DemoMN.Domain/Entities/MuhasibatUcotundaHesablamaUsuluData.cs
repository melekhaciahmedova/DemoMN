namespace DemoMN.Domain.Entities;

public class MuhasibatUcotundaHesablamaUsuluData
{
   private static readonly Guid Normativ_üsulId = Guid.Parse("d1194edf-0b85-43b9-84b0-3136a10ff8b5");
   private static readonly Guid Öhdəlik_üsuluId = Guid.Parse("5b433f05-b292-4653-8dc2-1b5de328b28f");
    public static readonly List<MuhasibatUcotundaHesablamaUsulu> MuhasibatUcotundaHesablamaUsulus =
[
         new(Normativ_üsulId,"Normativ üsul"), 
         new(Öhdəlik_üsuluId,"Öhdəlik üsulu"), 
];
}
