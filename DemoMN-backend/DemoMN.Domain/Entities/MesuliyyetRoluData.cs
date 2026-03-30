namespace DemoMN.Domain.Entities;

public class MesuliyyetRoluData
{
   private static readonly Guid YoxlamaId = Guid.Parse("65b983fe-d657-4d0f-946e-1188f5f9057a");
   private static readonly Guid TəsdiqId = Guid.Parse("e72d776a-355d-49c3-b5d6-4c2f8507c3e3");
   private static readonly Guid İştirakId = Guid.Parse("88bec090-24ec-45fc-81ce-151f236b8c57");
   private static readonly Guid HesabladıId = Guid.Parse("1dd2dee4-56e9-47a3-a1e1-3fe28b6a94f2");
    public static readonly List<MesuliyyetRolu> MesuliyyetRolus =
[
         new(YoxlamaId,"Yoxlama"), 
         new(TəsdiqId,"Təsdiq"), 
         new(İştirakId,"İştirak"), 
         new(HesabladıId,"Hesabladı"), 
];
}
