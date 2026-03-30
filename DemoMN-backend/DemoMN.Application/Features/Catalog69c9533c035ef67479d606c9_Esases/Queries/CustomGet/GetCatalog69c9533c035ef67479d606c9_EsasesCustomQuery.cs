
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.DTOs.Catalog69c9533c035ef67479d606c9_Esas;
        
        namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Queries.CustomGet;
        
        public sealed record GetCatalog69c9533c035ef67479d606c9_EsasesCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
