
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.KontragentinNovus.DTOs.KontragentinNovu;
        
        namespace DemoMN.Application.Features.KontragentinNovus.Queries.CustomGet;
        
        public sealed record GetKontragentinNovusCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
