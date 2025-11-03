CODE REVIEW - Backend 

Resumo: 
Backend simples em Express.js que implementa endpoints para gerenciar tarefas (criar, atualizar e deletar) através de requisições POST com diferentes ações. 

Avaliação 

Funcionalidade (2 pts) 

O código funciona conforme o esperado 
Todas as funcionalidades principais foram implementadas 
Não há erros ou travamentos 

Comentário: 
Funcionalidades implementadas: 

Criar tarefas 

Atualizar tarefas 

Deletar tarefas 

CORS configurado 

Logs de console para debug 

Observação: Dados mantidos em memória (perdidos ao reiniciar servidor) 
Pontuação: 2/2 

Nomenclatura e Legibilidade (2 pts) 

Variáveis e funções com nomes claros e descritivos 
Código legível e bem indentado 
Comentários úteis e padronização visual 

Comentário: 
Código limpo e direto: 

Variáveis descritivas: tarefas, action, task, id 

Boa indentação 

Estrutura simples e fácil de entender 

Pontuação: 2/2 

Separação de Responsabilidades (2 pts) 

Código modularizado e bem organizado 
Segue padrão de arquitetura (camadas, MVC, etc.) 
Evita duplicação de código 

Comentário: 
Para um projeto pequeno, está adequado: 

Configuração do Express separada das rotas 

Lógica de cada ação (create/update/delete) bem separada 

Sem duplicação de código 

Pontuação: 2/2 

Validações (1 pt) 

Entradas e campos validados corretamente 
Regras de negócio bem aplicadas 

Comentário: 
Validações básicas implementadas: 

Verifica se action existe 

Verifica se task existe no create/update 

Verifica se id existe no delete 

Retorna erro 400 para requisições inválidas 

Pontuação: 1/1 

Tratamento de Erros e Exceções (1 pt) 

Uso adequado de try/catch 
Mensagens de erro claras e seguras 

Comentário: 
Tratamento presente: 

Retorna status 400 com mensagem de erro 

Logs no console para debug 

Observação: Não tem try/catch, mas para essa simplicidade está ok 
Pontuação: 0.8/1 

Integração (1 pt) 

Comunicação consistente entre front e back 
Endpoints claros e bem documentados 

Comentário: 
Integração funcional: 

CORS habilitado corretamente 

Aceita JSON no body 

Endpoint único e funcional 

Retorna mensagens de sucesso claras 

Pontuação: 1/1 

Documentação (1 pt) 

README explicativo e atualizado 
Código auto-explicativo 

Comentário: 
Código simples e auto-explicativo 
Observação: Falta README com instruções 
Pontuação: 0.5/1 

Pontuação Total Backend: 9.3/10 pts 

Observações 
Funcionando bem: 

CRUD completo 

CORS configurado 

Respostas claras 

Logs para debug 

 
