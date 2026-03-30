
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.DTOs.Teserrufatemeliyyatlari_Esas;
        
        namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Queries.CustomGet;
        
        public sealed record GetTeserrufatemeliyyatlari_EsasesCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
