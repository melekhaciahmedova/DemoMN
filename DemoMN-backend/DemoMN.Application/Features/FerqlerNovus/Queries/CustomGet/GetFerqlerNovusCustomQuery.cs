
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.FerqlerNovus.DTOs.FerqlerNovu;
        
        namespace DemoMN.Application.Features.FerqlerNovus.Queries.CustomGet;
        
        public sealed record GetFerqlerNovusCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
