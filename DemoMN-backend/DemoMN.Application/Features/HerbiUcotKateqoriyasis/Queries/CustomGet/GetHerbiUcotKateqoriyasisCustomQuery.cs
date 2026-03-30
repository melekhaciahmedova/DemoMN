
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.HerbiUcotKateqoriyasis.DTOs.HerbiUcotKateqoriyasi;
        
        namespace DemoMN.Application.Features.HerbiUcotKateqoriyasis.Queries.CustomGet;
        
        public sealed record GetHerbiUcotKateqoriyasisCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
