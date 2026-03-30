namespace DemoMN.Domain.Entities;

public class MexaricData
{
   private static readonly Guid KontragentlərId = Guid.Parse("5ac1472e-3934-4503-89cb-90f8cdae39e0");
   private static readonly Guid Pul_vasitələriId = Guid.Parse("aec8734f-776d-4eb2-941c-33dad680985e");
   private static readonly Guid Gəlirlər_xərclərId = Guid.Parse("7cc1447f-abee-4036-91f1-96b9f0d55f85");
   private static readonly Guid Sair_aktivlər_passivlərId = Guid.Parse("73cb81ab-a753-4c59-91b0-a4930976659c");
   private static readonly Guid Gəlirlər_Xərclər_Sair_aktivlər_passivlər_hərəkətləriId = Guid.Parse("42d9269c-c63a-475a-8e59-c4edd3e9cd2e");
   private static readonly Guid NomenklaturaId = Guid.Parse("12aacc18-d6da-4c2c-a287-4aa03cf11692");
    public static readonly List<Mexaric> Mexarics =
[
         new(KontragentlərId,"Kontragentlər"), 
         new(Pul_vasitələriId,"Pul vasitələri"), 
         new(Gəlirlər_xərclərId,"Gəlirlər/ xərclər"), 
         new(Sair_aktivlər_passivlərId,"Sair aktivlər/ passivlər"), 
         new(Gəlirlər_Xərclər_Sair_aktivlər_passivlər_hərəkətləriId,"Gəlirlər/ Xərclər - Sair aktivlər/ passivlər hərəkətləri"), 
         new(NomenklaturaId,"Nomenklatura"), 
];
}
