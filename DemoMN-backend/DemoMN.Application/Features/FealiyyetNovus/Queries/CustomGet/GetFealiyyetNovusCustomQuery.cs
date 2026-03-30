
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.FealiyyetNovus.DTOs.FealiyyetNovu;
        
        namespace DemoMN.Application.Features.FealiyyetNovus.Queries.CustomGet;
        
        public sealed record GetFealiyyetNovusCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
