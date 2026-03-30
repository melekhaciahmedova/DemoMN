
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Cinses.DTOs.Cins;
        
        namespace DemoMN.Application.Features.Cinses.Queries.CustomGet;
        
        public sealed record GetCinsesCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
