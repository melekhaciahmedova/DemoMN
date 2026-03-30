
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Dovriliks.DTOs.Dovrilik;
        
        namespace DemoMN.Application.Features.Dovriliks.Queries.CustomGet;
        
        public sealed record GetDovriliksCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
