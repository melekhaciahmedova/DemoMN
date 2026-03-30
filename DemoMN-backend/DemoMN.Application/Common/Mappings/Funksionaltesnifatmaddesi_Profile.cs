using AutoMapper;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.CreateFunksionaltesnifatmaddesi_;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Commands.UpdateFunksionaltesnifatmaddesi_;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.DTOs.Funksionaltesnifatmaddesi_;
using DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.Queries.GetFunksionaltesnifatmaddesi_ById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class Funksionaltesnifatmaddesi_Profile :  Profile
{
    public Funksionaltesnifatmaddesi_Profile()
    {
        CreateMap<Funksionaltesnifatmaddesi_, Funksionaltesnifatmaddesi_Dto>().ReverseMap();
        CreateMap<Funksionaltesnifatmaddesi_, CreateFunksionaltesnifatmaddesi_Dto>();
        CreateMap<Funksionaltesnifatmaddesi_, GetFunksionaltesnifatmaddesi_ByIdQuery>().ReverseMap();
        CreateMap<CreateFunksionaltesnifatmaddesi_Command, Funksionaltesnifatmaddesi_>().ReverseMap();
        CreateMap<UpdateFunksionaltesnifatmaddesi_Command, Funksionaltesnifatmaddesi_>().ReverseMap();
        CreateMap<UpdateFunksionaltesnifatmaddesi_Command, UpdateFunksionaltesnifatmaddesi_Dto>().ReverseMap();
        CreateMap<Funksionaltesnifatmaddesi_, UpdateFunksionaltesnifatmaddesi_Dto>().ReverseMap();
        CreateMap<CreateFunksionaltesnifatmaddesi_Dto, Funksionaltesnifatmaddesi_>().ReverseMap();
        CreateMap<UpdateFunksionaltesnifatmaddesi_Dto, Funksionaltesnifatmaddesi_>().ReverseMap();
        CreateMap<BulkCreateFunksionaltesnifatmaddesi_Dto, Funksionaltesnifatmaddesi_>().ReverseMap();
    }
}