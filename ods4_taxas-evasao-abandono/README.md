# Estudo exploratório das Taxas de Evasão e Taxas de Abandono escolar na Educação Básica no estado do Paraná e município de Curitiba
**Equipe:** Ana Luísa S de M Momm  
**ODS 4:** Educação de qualidade · **Meta relacionada:** 4.1   
**Área de estudo e período:** municípios do Paraná em 2021 (mapa 1) · bairros e escolas de Curitiba em 2023 (mapas 2 e 3)   
**Mapas interativos:**
1. [Abrir mapa 1 no GitHub Pages](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods4_taxas-evasao-abandono/mapa1/)
2. [Abrir mapa 2 no GitHub Pages](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods4_taxas-evasao-abandono/mapa2/)
3. [Abrir mapa 3 no GitHub Pages](https://labgeolivreufpr.github.io/sig_sdgs_2026/ods4_taxas-evasao-abandono/mapa3/)

## Pergunta e ligação com o ODS

Análise 1 - Quais municípios do Paraná concentram maiores taxas de evasão escolar nos ensinos fundamental e médio?  
Análise 2 - Quais bairros de Curitiba concentram maiores taxas de abandono escolar no ensino médio da rede pública e como essas taxas se relacionam com os índices socioeconômicos dos alunos?  
Análise 3 - Existe relação entre as taxas de abandono escolar no ensino médio da rede pública e o tempo percorrido até os pontos de ônibus do eixo estrutural de Curitiba?

As perguntas buscam explorar como as taxas de evasão e abandono escolar na Educação Básica se distribuem espacialmente no estado do Paraná e no município de Curitiba e se existem relações espaciais com outras variáveis. Essas análises se relacionam com a ODS 4 (educação de qualidade), meta 4.1 - "Até 2030, garantir que todas as meninas e meninos completem o ensino primário e secundário livre, equitativo e de qualidade, que conduza a resultados de aprendizagem relevantes e eficazes", uma vez que taxas de evasão e abandono escolar são desafios a serem superados para atingir parte da meta.

## Dados

| Camada ou tabela | Fonte | Ano de extração | Uso na análise |
| --- | --- | --- | --- |
| Taxas de evasão escolar | [INEP](https://www.gov.br/inep/pt-br/acesso-a-informacao/dados-abertos/indicadores-educacionais/taxas-de-transicao) | 2021 | Visualização espacial das taxas de evasão escolar na educação básica por município do Paraná|
| Taxas de abandono escolar | [INEP](https://www.gov.br/inep/pt-br/acesso-a-informacao/dados-abertos/indicadores-educacionais/taxas-de-rendimento-escolar) | 2023 | Visualização espacial das taxas de abandono escolar na educação básica agregadas por bairro de Curitiba; Representação proporcional do total de alunos que abandonaram a escola no ensino médio no ano de referência, por escola |
| Catálogo de escolas | [INEP](https://anonymousdata.inep.gov.br/analytics/saw.dll?Portal) | Não informado | Localização das escolas com número identificador utilizada para unir atributos e agregar dados aos bairros de Curitiba |
| Quantidade de matrículas | [INEP](https://www.gov.br/inep/pt-br/acesso-a-informacao/dados-abertos/microdados/censo-escolar) | 2023 | Cálculo do total de alunos que abandonaram o Ensino Médio no ano de referência para fins de agregação dos dados aos bairros onde os alunos estudam|
| Índices socioeconômicos dos alunos | [INEP](https://www.gov.br/inep/pt-br/acesso-a-informacao/dados-abertos/indicadores-educacionais/nivel-socioeconomico) | 2023 | Visualização espacial de desigualdades socioeconômicas, análise de clusters e relação entre a variável analisada e as taxas de abandono escolar |
| Municípios e Mesorregiões do Paraná | [IBGE](https://www.ibge.gov.br/geociencias/organizacao-do-territorio/malhas-territoriais/15774-malhas.html?edicao=36516&t=downloads) | 2022 | Contextualização das áreas e representação das unidades de análise |
| Divisa de Bairros | [IPPUC](https://ippuc.org.br/geodownloads/geo.htm) | 2024 | Contextualização das áreas e representação das unidades de análise |
| Eixos estruturantes | [IPPUC](https://geocuritiba.ippuc.org.br/server/rest/services/Hosted/eixos_estruturantes_v2/FeatureServer) | Não informado | Localização dos pontos de ônibus nos eixos estruturantes.|
| Eixos de rua | [IPPUC](https://ippuc.org.br/geodownloads/geo.htm) | 2025 | Rede de conexão entre pontos de ônibus dos eixos estruturantes e as escolas |
| Pontos de ônibus | [URBS](https://dadosabertos.curitiba.pr.gov.br/conjuntodado/detalhe?chave=ca40f13b-ef61-472b-810f-dd705f85fd2e) | 2026 | Localização dos pontos de ônibus nos eixos estruturantes; Tempo de percurso do pedestre entre os pontos de ônibus de acesso ao BRT dos eixos estruturantes até as escolas |
| OpenStreetMap | [OSM](https://www.openstreetmap.org) | 2026 | Mapa Base |

## Métodos e resultados

### Análise 1 · Taxas de evasão na educação básica por município do Paraná em 2021

A análise foi realizada utilizando softwares QGIS (versão 4.2.2) e GEODA (versão 1.22). No QGIS, foi realizado *join* entre o arquivo .csv contendo taxas de evasão escolar do ensino básico por município e o arquivo *shapefile* com dados vetoriais dos municípios paranaenses. A chave utilizada para o *join* foi o código cadastral dos municípios. Assim, foram gerados mapas com representação graduada tanto das taxas de evasão no Ensino Fundamental quanto no Ensino Médio. 
Essa camada resultante foi exportada em formato .gpkg para leitura no software GEODA. Pretendeu-se analisar a influência dos municípios vizinhos nas taxas de evasão escolar e possível formação de *clusters*. Para tanto, utilizou-se análise LISA para o ensino fundamental e para o ensino médio.  
Dessa forma, foram produzidos mapas cloropléticos das taxas de evasão e os mapas das análises de clusters em ambas modalidades de Ensino Básico estudadas. Enquanto os mapas cloropléticos demostram desigualdades em relação às taxas por meio de escala de cores, o mapa de *clusters* permite aferir estatisticamente se essas desigualdades formam padrões espaciais por meio de testes de significância e do índice de Moran. 

| Variável analisada | Método de vizinhança | Moran's I | pseudo-p-value |Resultado|
| --- | --- | --- | --- | --- |
| Taxas de Evasão no Ensino Fundamental | *Queen* | 0.141 | 0.002 |Correlação positiva fraca. Resultado estatisticamente significativo.|
| Taxas de Evasão no Ensino Médio | *Queen* | 0.135 | 0.001 |Correlação positiva fraca. Resultado estatisticamente significativo.|

Utilizou-se como SRC de Projeto SIRGAS 2000 UTM 22 S.   

### Análise 2 · Taxas de abandono e índices socioeconômicos na educação pública do ensino médio agregados por bairro de Curitiba em 2023

Ainda no software QGIS, foram cruzados dados do catálogo de escolas, taxas de abandono, índices socioeconômicos dos alunos, quantidade de alunos que respondeu a pesquisa do INSE e número de matrículas da rede pública de ensino médio em Curitiba. A partir da camada de pontos vetoriais das escolas foi realizado *join* com demais camadas .csv pelo código identificador de cada colégio. Assim, foi possível calcular o número de estudantes que abandonaram a escola por unidade educacional e agregar esses dados aos bairros (polígonos vetoriais), a fim de calcular as taxas de abandono por bairro. Já para o agregar os índices socioeconômicos dos estudantes de cada escola aos bairros foi necessário realizar média ponderada, utilizando como peso o número de estudantes que respondeu à pesquisa socioeconômica em 2023. Para realizar ambos *spatial joins* simultaneamente, recorreu-se à ferramenta nativa do QGIS "expressão SQL". Através dessa ferramenta foi possível rodar a  operação do comando SQL, conforme segue:

```sql
SELECT 
    b.*,
    SUM(e."QTD_ALUNOS_INSE") AS soma_alunos_inse,
    SUM(e."QT_MAT_MED") AS soma_mat_med,
    SUM(e."QT_ABANDONO_MED") AS soma_abandono_med,
    SUM(e."MEDIA_INSE" * e."QTD_ALUNOS_INSE") / 
    NULLIF(
        SUM(CASE WHEN e."MEDIA_INSE" IS NOT NULL THEN e."QTD_ALUNOS_INSE" ELSE 0 END), 
        0
    ) AS media_pond_inse
FROM 
    "Divisa de Bairros de Curitiba (IPPUC)" AS b
LEFT JOIN 
    "Total de Alunos que abandonaram o Ensino Médio, por escola (2023)" AS e
ON 
    ST_Intersects(b.geometry, e.geometry)
GROUP BY 
    b.rowid
```

Foi realizado mapa de *clusters* dos índices socioeconômicos dos alunos agregados por bairro para verificar se há formação de padrões de desigualdades sociais espacializadas. Para isso utilizou-se análise LISA no software GEODA. Seguem resultados na tabela abaixo:

| Variável analisada | Método de vizinhança | Moran's I | pseudo-p-value |Resultado|
| --- | --- | --- | --- | --- |
| Índice socioeconomico | *Queen* | 0.122 | 0.056 | Correlação positiva fraca, sem evidência forte de autocorrelação espacial global. Significância um pouco acima do limiar aceitável para esse tipo de análise (>0.05)|

No software GEODA foi verificado se há relação entre a variação dos índices socioeconômicos agregados pelos bairros das escolas e a variação da taxa de abandono escolar, também agregada nos bairros. Seguem resultados:

| Variável independente | Variável dependente | R² | slope b | p-value-b |Resultado|
| --- | --- | --- | --- | --- | --- |
| Índice socioeconomico | Taxa de abandono | 0.167 | -1.438 | 0.003 | O índice socioeconomico sozinho explica apenas 16,7% da variação da taxa de abandono. As variáveis possuem relação inversa conforme esperado (maior índice socioeconomico, menor taxa de abandono). Os resultados são estatisticamente significativos. |

Utilizou-se como SRC de Projeto SIRGAS 2000 UTM 22 S.   

### Análise 3 · Estudo exploratório da relação entre taxas de abandono da rede pública do ensino médio e tempo de deslocamento até pontos de ônibus do eixo estrutural de Curitiba em 2023
A última análise buscou explorar se haveria relação entre o tempo de deslocamento dos pontos de ônibus dos eixos estuturantes e as taxas de abandono no ensino médio. As isócrinas de 600 em 600 segundos (10 em 10 minutos) foram feitas com auxílio do plugin QNEAT. Foi considerada uma velocidade de 5km/h para simular a velocidade do pedestre. Com a operação *spatial join* coletou-se os tempos das isócrinas para a camada de pontos vetoriais que representam as escolas, extraindo os valores do geocampo para o geo-objeto. Novamente foi feita análise com auxílio do software GEODA para verificar possível relação entre as variáveis. No entando, os resultados mostraram que não há relação linear entre as variáveis, uma vez que os valores de Coeficiente de Determinação (R²) e slope-b tendem a zero.
Utilizou-se como SRC de Projeto SIRGAS 2000 UTM 22 S.    


## Limitações

As análises pretendiam considerar apenas taxas de evasão. Porém, os dados de evasão mais atualizados datam de 2021, ano pandêmico e atípico que podem ter alterado as taxas em relação a outros anos. Além disso, os dados de evasão só foram disponibilizados pelo INEP de maneira agregada por município ou estado, ou seja, não foram disponibilizados dados de evasão por escola. Assim, foram utilizados dados de abandono nas análises das escolas como indicativo de um problema semelhante - alunos que potencialmente podem não ter se graduado no Ensino Básico. Taxas de evasão não são sinônimas de Taxas de Abandono. As análises se limitam ao ano específico de referência, sem levar em consideração a variação das taxas ao longo do tempo. No mapa 2, as taxas de abandono e índices socioeconômicos foram agregados por bairros aonde os alunos estudam e não necessariamente aonde os alunos moram. O tempo de deslocamento no mapa 3 considerou apenas a rede BRT dos eixos estruturantes, sem considerar outras redes do transporte público. As taxas coletadas são valores arredondados, que podem distorcer o número absoluto de alunos ao serem convertidas. Alguns bairros de Curitiba não têm escolas, ou seja, não possuem taxas de abandono, podendo fragilizar a análise de *clusters* ao se criar espaços vazios como vizinhos e isolar bairros com uso da metodologia de vizinhança *Queen*. 


## Produtos e créditos

A partir das análises descritas foram produzidas versões em PDF e *web* dos mapas produzidos. Para mapa versão *web* utilizou-se complemento [qgis2web](https://plugins.qgis.org/plugins/qgis2web/). A interface *web* foi gerada com base na biblioteca [Leaflet](https://leafletjs.com/). O mapa base foi extraído do projeto [© OpenStreetMap contributors](https://www.openstreetmap.org). 