using AutoMapper;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.CreateKontragentler_Umumimelumat;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.Commands.UpdateKontragentler_Umumimelumat;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.DTOs.Kontragentler_Umumimelumat;
using DemoMN.Application.Features.Kontragentler_Umumimelumats.Queries.GetKontragentler_UmumimelumatById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class Kontragentler_UmumimelumatProfile :  Profile
{
    public Kontragentler_UmumimelumatProfile()
    {
        CreateMap<Kontragentler_Umumimelumat, Kontragentler_UmumimelumatDto>().ReverseMap();
        CreateMap<Kontragentler_Umumimelumat, CreateKontragentler_UmumimelumatDto>();
        CreateMap<Kontragentler_Umumimelumat, GetKontragentler_UmumimelumatByIdQuery>().ReverseMap();
        CreateMap<CreateKontragentler_UmumimelumatCommand, Kontragentler_Umumimelumat>().ReverseMap();
        CreateMap<UpdateKontragentler_UmumimelumatCommand, Kontragentler_Umumimelumat>().ReverseMap();
        CreateMap<UpdateKontragentler_UmumimelumatCommand, UpdateKontragentler_UmumimelumatDto>().ReverseMap();
        CreateMap<Kontragentler_Umumimelumat, UpdateKontragentler_UmumimelumatDto>().ReverseMap();
        CreateMap<CreateKontragentler_UmumimelumatDto, Kontragentler_Umumimelumat>().ReverseMap();
        CreateMap<UpdateKontragentler_UmumimelumatDto, Kontragentler_Umumimelumat>().ReverseMap();
        CreateMap<BulkCreateKontragentler_UmumimelumatDto, Kontragentler_Umumimelumat>().ReverseMap();
    }
}