namespace DemoMN.Domain.Entities;

public class FerqlerNovuData
{
   private static readonly Guid Müvəqqəti_fərqlərId = Guid.Parse("4639bd35-79d0-4910-9086-97bfec9af02b");
   private static readonly Guid Daimi_fərqlərId = Guid.Parse("e538edd4-3fb3-4e9f-81f7-b972d7cb9c7a");
    public static readonly List<FerqlerNovu> FerqlerNovus =
[
         new(Müvəqqəti_fərqlərId,"Müvəqqəti fərqlər"), 
         new(Daimi_fərqlərId,"Daimi fərqlər"), 
];
}
