
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.DTOs.Catalog69c965fb035ef67479d606ca_Esas;
        
        namespace DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Queries.CustomGet;
        
        public sealed record GetCatalog69c965fb035ef67479d606ca_EsasesCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
