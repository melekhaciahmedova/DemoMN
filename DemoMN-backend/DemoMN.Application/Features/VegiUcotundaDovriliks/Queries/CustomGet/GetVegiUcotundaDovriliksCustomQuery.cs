
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.VegiUcotundaDovriliks.DTOs.VegiUcotundaDovrilik;
        
        namespace DemoMN.Application.Features.VegiUcotundaDovriliks.Queries.CustomGet;
        
        public sealed record GetVegiUcotundaDovriliksCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
