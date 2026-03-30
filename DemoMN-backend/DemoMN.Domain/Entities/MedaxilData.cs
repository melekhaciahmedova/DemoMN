namespace DemoMN.Domain.Entities;

public class MedaxilData
{
   private static readonly Guid KontragentlərId = Guid.Parse("e65ecc61-4b8a-4f96-91b6-a06c5a71b6c0");
   private static readonly Guid Pul_vasitələriId = Guid.Parse("33cb823d-8eb1-48df-825c-f1ddfa2b749c");
   private static readonly Guid Gəlirlər_xərclərId = Guid.Parse("e33b3639-c669-4694-bd7c-8640b0538a89");
   private static readonly Guid Sair_aktivlər_passivlərId = Guid.Parse("ccd525c0-9da6-4405-b390-9d0b7823ead1");
   private static readonly Guid Gəlirlər_Xərclər_Sair_aktivlər_passivlər_hərəkətləriId = Guid.Parse("5200452d-b3fc-42b5-ad48-fc7e81c71e5b");
   private static readonly Guid NomenklaturaId = Guid.Parse("40bb0f18-2bc7-4e6f-a6f3-883d9ee63206");
    public static readonly List<Medaxil> Medaxils =
[
         new(KontragentlərId,"Kontragentlər"), 
         new(Pul_vasitələriId,"Pul vasitələri"), 
         new(Gəlirlər_xərclərId,"Gəlirlər/ xərclər"), 
         new(Sair_aktivlər_passivlərId,"Sair aktivlər/ passivlər"), 
         new(Gəlirlər_Xərclər_Sair_aktivlər_passivlər_hərəkətləriId,"Gəlirlər/ Xərclər - Sair aktivlər/ passivlər hərəkətləri"), 
         new(NomenklaturaId,"Nomenklatura"), 
];
}
