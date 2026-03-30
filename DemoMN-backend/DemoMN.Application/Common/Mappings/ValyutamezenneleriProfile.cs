using AutoMapper;
using DemoMN.Application.Features.Valyutamezenneleris.Commands.CreateValyutamezenneleri;
using DemoMN.Application.Features.Valyutamezenneleris.Commands.UpdateValyutamezenneleri;
using DemoMN.Application.Features.Valyutamezenneleris.DTOs.Valyutamezenneleri;
using DemoMN.Application.Features.Valyutamezenneleris.Queries.GetValyutamezenneleriById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class ValyutamezenneleriProfile :  Profile
{
    public ValyutamezenneleriProfile()
    {
        CreateMap<Valyutamezenneleri, ValyutamezenneleriDto>().ReverseMap();
        CreateMap<Valyutamezenneleri, CreateValyutamezenneleriDto>();
        CreateMap<Valyutamezenneleri, GetValyutamezenneleriByIdQuery>().ReverseMap();
        CreateMap<CreateValyutamezenneleriCommand, Valyutamezenneleri>().ReverseMap();
        CreateMap<UpdateValyutamezenneleriCommand, Valyutamezenneleri>().ReverseMap();
        CreateMap<UpdateValyutamezenneleriCommand, UpdateValyutamezenneleriDto>().ReverseMap();
        CreateMap<Valyutamezenneleri, UpdateValyutamezenneleriDto>().ReverseMap();
        CreateMap<CreateValyutamezenneleriDto, Valyutamezenneleri>().ReverseMap();
        CreateMap<UpdateValyutamezenneleriDto, Valyutamezenneleri>().ReverseMap();
        CreateMap<BulkCreateValyutamezenneleriDto, Valyutamezenneleri>().ReverseMap();
    }
}