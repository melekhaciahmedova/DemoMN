
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Novs.DTOs.Nov;
        
        namespace DemoMN.Application.Features.Novs.Queries.CustomGet;
        
        public sealed record GetNovsCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
