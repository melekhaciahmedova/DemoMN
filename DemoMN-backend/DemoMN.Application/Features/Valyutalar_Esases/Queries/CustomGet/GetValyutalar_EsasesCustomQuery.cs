
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Valyutalar_Esases.DTOs.Valyutalar_Esas;
        
        namespace DemoMN.Application.Features.Valyutalar_Esases.Queries.CustomGet;
        
        public sealed record GetValyutalar_EsasesCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
