import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureSqlRecommendedelasticpoolsdecoupled implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure SQL Recommendedelasticpoolsdecoupled',
                name: 'N8nDevAzureSqlRecommendedelasticpoolsdecoupled',
                icon: { light: 'file:./azure-sql-recommendedelasticpoolsdecoupled.png', dark: 'file:./azure-sql-recommendedelasticpoolsdecoupled.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Manages Azure SQL Database CRUD, recommendations, and operations.',
                defaults: { name: 'Azure SQL Recommendedelasticpoolsdecoupled' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureSqlRecommendedelasticpoolsdecoupledApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
