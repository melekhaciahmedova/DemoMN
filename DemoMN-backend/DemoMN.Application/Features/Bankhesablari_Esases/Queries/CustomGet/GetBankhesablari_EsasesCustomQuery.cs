
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Bankhesablari_Esases.DTOs.Bankhesablari_Esas;
        
        namespace DemoMN.Application.Features.Bankhesablari_Esases.Queries.CustomGet;
        
        public sealed record GetBankhesablari_EsasesCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
