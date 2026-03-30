namespace DemoMN.Domain.Entities;

public class MelumatMenbeyiData
{
   private static readonly Guid Satışdan_gəlir_və_satışın_maya_dəyəriId = Guid.Parse("1f54eba5-956b-4059-b262-98285ab99523");
   private static readonly Guid Pul_vəsaitləri_Gəlirlər_Xərclər_hərəkətləriId = Guid.Parse("910030b7-940f-4f1d-b30d-63cf1085211e");
   private static readonly Guid Pul_vəsaitləri_Kontragent_hərəkətləriId = Guid.Parse("b4c1c115-75a6-41f7-9e11-82a9afd01338");
   private static readonly Guid Pul_vəsaitləri_Pul_vəsaitləri_hərəkətləriId = Guid.Parse("fa55eeca-a172-462d-a77a-273b5dfb8069");
   private static readonly Guid Gəlirlər_Xərclər_Sair_aktivlər_passivlər_hərəkətləriId = Guid.Parse("4fb77806-8ac7-4626-857b-b57b3c7dbb4c");
   private static readonly Guid Kontragent_Gəlirlər_Xərclər_hərəkətləriId = Guid.Parse("3ae6160d-e3fb-450b-9242-1cd273639212");
   private static readonly Guid Kontragent_Kontragent_hərəkətləriId = Guid.Parse("bb5f6fcf-b8f1-4beb-a1ec-dd98033719be");
   private static readonly Guid Mövcud_aktivlərId = Guid.Parse("85f933ed-9563-4326-8235-461533e2858b");
   private static readonly Guid Nomenklatura_Nomenklatura_hərəkətləriId = Guid.Parse("043e83ce-e422-4509-a57c-a0494fb2c439");
   private static readonly Guid AlışlarId = Guid.Parse("8d9b05e3-78d8-4cd8-8b36-5635d61a0e2f");
   private static readonly Guid ƏDV_AlışlarId = Guid.Parse("7b4890d6-21d0-4d00-ad1c-08d85e13d22a");
   private static readonly Guid ƏDV_SatışlarId = Guid.Parse("df215924-dcb3-4526-9d93-076993f89d6a");
   private static readonly Guid Sair_xərclərId = Guid.Parse("0889b7e7-1558-4b70-9890-4c0e4cd303b0");
   private static readonly Guid Müştərilər_ilə_sənədlər_üzrə_hesablaşmalarId = Guid.Parse("42da5df2-0198-4add-a257-27d2033a3734");
   private static readonly Guid Təchizatçılar_ilə_sənədlər_üzrə_hesablaşmalarId = Guid.Parse("6a8c1e42-d298-440b-8324-c0ed6c1065b4");
   private static readonly Guid ƏV_amortizasiyasıId = Guid.Parse("03d55336-2f74-4512-b2bb-e0d9b9d1525a");
   private static readonly Guid QMA_amortizasiyasıId = Guid.Parse("6b4563df-7d8d-407e-8bc5-65a9fecafa79");
   private static readonly Guid ƏV_in_dəyəriId = Guid.Parse("471a567c-1ea8-4227-b3e6-4ffe8f7038d8");
   private static readonly Guid QMA_nın_dəyəriId = Guid.Parse("a5b49f84-c5c0-4ac0-bb61-2dd1876aa62e");
    public static readonly List<MelumatMenbeyi> MelumatMenbeyis =
[
         new(Satışdan_gəlir_və_satışın_maya_dəyəriId,"Satışdan gəlir və satışın maya dəyəri"), 
         new(Pul_vəsaitləri_Gəlirlər_Xərclər_hərəkətləriId,"Pul vəsaitləri – Gəlirlər/Xərclər hərəkətləri"), 
         new(Pul_vəsaitləri_Kontragent_hərəkətləriId,"Pul vəsaitləri – Kontragent hərəkətləri"), 
         new(Pul_vəsaitləri_Pul_vəsaitləri_hərəkətləriId,"Pul vəsaitləri – Pul vəsaitləri hərəkətləri"), 
         new(Gəlirlər_Xərclər_Sair_aktivlər_passivlər_hərəkətləriId,"Gəlirlər/Xərclər – Sair aktivlər/passivlər hərəkətləri"), 
         new(Kontragent_Gəlirlər_Xərclər_hərəkətləriId,"Kontragent – Gəlirlər/Xərclər hərəkətləri"), 
         new(Kontragent_Kontragent_hərəkətləriId,"Kontragent – Kontragent hərəkətləri"), 
         new(Mövcud_aktivlərId,"Mövcud aktivlər"), 
         new(Nomenklatura_Nomenklatura_hərəkətləriId,"Nomenklatura – Nomenklatura hərəkətləri"), 
         new(AlışlarId,"Alışlar"), 
         new(ƏDV_AlışlarId,"ƏDV Alışlar"), 
         new(ƏDV_SatışlarId,"ƏDV Satışlar"), 
         new(Sair_xərclərId,"Sair xərclər"), 
         new(Müştərilər_ilə_sənədlər_üzrə_hesablaşmalarId,"Müştərilər ilə sənədlər üzrə hesablaşmalar"), 
         new(Təchizatçılar_ilə_sənədlər_üzrə_hesablaşmalarId,"Təchizatçılar ilə sənədlər üzrə hesablaşmalar"), 
         new(ƏV_amortizasiyasıId,"ƏV amortizasiyası"), 
         new(QMA_amortizasiyasıId,"QMA amortizasiyası"), 
         new(ƏV_in_dəyəriId,"ƏV-in dəyəri"), 
         new(QMA_nın_dəyəriId,"QMA-nın dəyəri"), 
];
}
