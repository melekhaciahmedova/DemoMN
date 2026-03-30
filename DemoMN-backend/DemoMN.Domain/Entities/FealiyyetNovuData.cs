namespace DemoMN.Domain.Entities;

public class FealiyyetNovuData
{
   private static readonly Guid Neft_sektoruId = Guid.Parse("601ce674-c03b-4341-8604-a90ff4bfb4d9");
   private static readonly Guid Qeyri_Neft_sektoruId = Guid.Parse("b797cb27-4e0a-45ec-a527-81213061f504");
    public static readonly List<FealiyyetNovu> FealiyyetNovus =
[
         new(Neft_sektoruId,"Neft sektoru"), 
         new(Qeyri_Neft_sektoruId,"Qeyri-Neft sektoru"), 
];
}
