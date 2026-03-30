using AutoMapper;
using DemoMN.Application.Features.Muessise_Umumimelumats.Commands.CreateMuessise_Umumimelumat;
using DemoMN.Application.Features.Muessise_Umumimelumats.Commands.UpdateMuessise_Umumimelumat;
using DemoMN.Application.Features.Muessise_Umumimelumats.DTOs.Muessise_Umumimelumat;
using DemoMN.Application.Features.Muessise_Umumimelumats.Queries.GetMuessise_UmumimelumatById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class Muessise_UmumimelumatProfile :  Profile
{
    public Muessise_UmumimelumatProfile()
    {
        CreateMap<Muessise_Umumimelumat, Muessise_UmumimelumatDto>().ReverseMap();
        CreateMap<Muessise_Umumimelumat, CreateMuessise_UmumimelumatDto>();
        CreateMap<Muessise_Umumimelumat, GetMuessise_UmumimelumatByIdQuery>().ReverseMap();
        CreateMap<CreateMuessise_UmumimelumatCommand, Muessise_Umumimelumat>().ReverseMap();
        CreateMap<UpdateMuessise_UmumimelumatCommand, Muessise_Umumimelumat>().ReverseMap();
        CreateMap<UpdateMuessise_UmumimelumatCommand, UpdateMuessise_UmumimelumatDto>().ReverseMap();
        CreateMap<Muessise_Umumimelumat, UpdateMuessise_UmumimelumatDto>().ReverseMap();
        CreateMap<CreateMuessise_UmumimelumatDto, Muessise_Umumimelumat>().ReverseMap();
        CreateMap<UpdateMuessise_UmumimelumatDto, Muessise_Umumimelumat>().ReverseMap();
        CreateMap<BulkCreateMuessise_UmumimelumatDto, Muessise_Umumimelumat>().ReverseMap();
    }
}