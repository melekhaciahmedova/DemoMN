
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Mexarics.DTOs.Mexaric;
        
        namespace DemoMN.Application.Features.Mexarics.Queries.CustomGet;
        
        public sealed record GetMexaricsCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
