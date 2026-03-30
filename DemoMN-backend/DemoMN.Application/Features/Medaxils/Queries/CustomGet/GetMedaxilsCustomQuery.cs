
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Medaxils.DTOs.Medaxil;
        
        namespace DemoMN.Application.Features.Medaxils.Queries.CustomGet;
        
        public sealed record GetMedaxilsCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
