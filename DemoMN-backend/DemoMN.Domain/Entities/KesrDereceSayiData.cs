namespace DemoMN.Domain.Entities;

public class KesrDereceSayiData
{
   private static readonly Guid _1_işarəId = Guid.Parse("ed3d0f55-8ad3-4021-ac56-012579e6e946");
   private static readonly Guid _2_işarəId = Guid.Parse("bc5973b6-c10a-4e14-920d-9cd9abbf5fc1");
   private static readonly Guid _3_işarəId = Guid.Parse("6435f1a8-66d6-4d33-b6d2-0877935796b2");
    public static readonly List<KesrDereceSayi> KesrDereceSayis =
[
         new(_1_işarəId,"1 işarə"), 
         new(_2_işarəId,"2 işarə"), 
         new(_3_işarəId,"3 işarə"), 
];
}
