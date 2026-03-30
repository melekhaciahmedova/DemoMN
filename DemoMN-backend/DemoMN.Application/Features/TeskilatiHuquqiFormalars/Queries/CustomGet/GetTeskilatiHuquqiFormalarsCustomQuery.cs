
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.TeskilatiHuquqiFormalars.DTOs.TeskilatiHuquqiFormalar;
        
        namespace DemoMN.Application.Features.TeskilatiHuquqiFormalars.Queries.CustomGet;
        
        public sealed record GetTeskilatiHuquqiFormalarsCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
