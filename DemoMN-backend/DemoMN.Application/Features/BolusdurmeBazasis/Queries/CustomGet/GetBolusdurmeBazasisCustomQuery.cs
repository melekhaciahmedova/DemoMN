
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.BolusdurmeBazasis.DTOs.BolusdurmeBazasi;
        
        namespace DemoMN.Application.Features.BolusdurmeBazasis.Queries.CustomGet;
        
        public sealed record GetBolusdurmeBazasisCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
