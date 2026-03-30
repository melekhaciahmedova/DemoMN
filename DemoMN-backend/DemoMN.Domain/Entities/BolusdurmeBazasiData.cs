namespace DemoMN.Domain.Entities;

public class BolusdurmeBazasiData
{
   private static readonly Guid Realizasiyadan_gəlirlərId = Guid.Parse("e12e8aac-2ef9-4127-8cd9-785a5e001d62");
   private static readonly Guid Realizasiyadan_gəlirlər_və_qeyri_realizasiya_gəlirləriId = Guid.Parse("3122f9bb-f922-4517-b963-2fecfdad1907");
    public static readonly List<BolusdurmeBazasi> BolusdurmeBazasis =
[
         new(Realizasiyadan_gəlirlərId,"Realizasiyadan gəlirlər"), 
         new(Realizasiyadan_gəlirlər_və_qeyri_realizasiya_gəlirləriId,"Realizasiyadan gəlirlər və qeyri-realizasiya gəlirləri"), 
];
}
