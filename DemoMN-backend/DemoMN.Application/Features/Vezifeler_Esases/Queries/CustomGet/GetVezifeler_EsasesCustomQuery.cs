
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Vezifeler_Esases.DTOs.Vezifeler_Esas;
        
        namespace DemoMN.Application.Features.Vezifeler_Esases.Queries.CustomGet;
        
        public sealed record GetVezifeler_EsasesCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
