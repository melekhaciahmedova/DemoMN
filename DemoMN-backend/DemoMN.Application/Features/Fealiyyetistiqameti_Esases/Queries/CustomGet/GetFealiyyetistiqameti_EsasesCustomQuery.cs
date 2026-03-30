
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.DTOs.Fealiyyetistiqameti_Esas;
        
        namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Queries.CustomGet;
        
        public sealed record GetFealiyyetistiqameti_EsasesCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
