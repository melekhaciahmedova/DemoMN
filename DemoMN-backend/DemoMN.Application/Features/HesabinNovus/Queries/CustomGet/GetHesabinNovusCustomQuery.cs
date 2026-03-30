
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.HesabinNovus.DTOs.HesabinNovu;
        
        namespace DemoMN.Application.Features.HesabinNovus.Queries.CustomGet;
        
        public sealed record GetHesabinNovusCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
