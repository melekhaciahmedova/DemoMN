using AutoMapper;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.CreateMuessise_Tabelimuessiseler;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.UpdateMuessise_Tabelimuessiseler;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.DTOs.Muessise_Tabelimuessiseler;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.Queries.GetMuessise_TabelimuessiselerById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class Muessise_TabelimuessiselerProfile :  Profile
{
    public Muessise_TabelimuessiselerProfile()
    {
        CreateMap<Muessise_Tabelimuessiseler, Muessise_TabelimuessiselerDto>().ReverseMap();
        CreateMap<Muessise_Tabelimuessiseler, CreateMuessise_TabelimuessiselerDto>();
        CreateMap<Muessise_Tabelimuessiseler, GetMuessise_TabelimuessiselerByIdQuery>().ReverseMap();
        CreateMap<CreateMuessise_TabelimuessiselerCommand, Muessise_Tabelimuessiseler>().ReverseMap();
        CreateMap<UpdateMuessise_TabelimuessiselerCommand, Muessise_Tabelimuessiseler>().ReverseMap();
        CreateMap<UpdateMuessise_TabelimuessiselerCommand, UpdateMuessise_TabelimuessiselerDto>().ReverseMap();
        CreateMap<Muessise_Tabelimuessiseler, UpdateMuessise_TabelimuessiselerDto>().ReverseMap();
        CreateMap<CreateMuessise_TabelimuessiselerDto, Muessise_Tabelimuessiseler>().ReverseMap();
        CreateMap<UpdateMuessise_TabelimuessiselerDto, Muessise_Tabelimuessiseler>().ReverseMap();
        CreateMap<BulkCreateMuessise_TabelimuessiselerDto, Muessise_Tabelimuessiseler>().ReverseMap();
    }
}