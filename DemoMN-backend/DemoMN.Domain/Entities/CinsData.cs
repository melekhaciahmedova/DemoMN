namespace DemoMN.Domain.Entities;

public class CinsData
{
   private static readonly Guid KişiId = Guid.Parse("1382d771-658a-4e75-92de-7bcad520afda");
   private static readonly Guid OrtaId = Guid.Parse("96907706-509d-437d-a5d1-50088bd7fd23");
   private static readonly Guid QadınId = Guid.Parse("739a97d9-1a87-4fec-8127-ce6a8787f4f8");
    public static readonly List<Cins> Cinses =
[
         new(KişiId,"Kişi"), 
         new(OrtaId,"Orta"), 
         new(QadınId,"Qadın"), 
];
}
