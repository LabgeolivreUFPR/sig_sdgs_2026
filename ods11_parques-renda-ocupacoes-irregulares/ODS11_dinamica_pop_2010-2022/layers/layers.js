var wms_layers = [];

var format_mapa2grade_pop_ctba_0 = new ol.format.GeoJSON();
var features_mapa2grade_pop_ctba_0 = format_mapa2grade_pop_ctba_0.readFeatures(json_mapa2grade_pop_ctba_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_mapa2grade_pop_ctba_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mapa2grade_pop_ctba_0.addFeatures(features_mapa2grade_pop_ctba_0);
var lyr_mapa2grade_pop_ctba_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mapa2grade_pop_ctba_0, 
                style: style_mapa2grade_pop_ctba_0,
                popuplayertitle: 'mapa 2 — grade_pop_ctba',
                interactive: true,
    title: 'mapa 2 — grade_pop_ctba<br />\
    <img src="styles/legend/mapa2grade_pop_ctba_0_0.png" /> -1600 habitantes<br />\
    <img src="styles/legend/mapa2grade_pop_ctba_0_1.png" /> -1600 - -1200<br />\
    <img src="styles/legend/mapa2grade_pop_ctba_0_2.png" /> -1200 - -800<br />\
    <img src="styles/legend/mapa2grade_pop_ctba_0_3.png" /> -800 - -400<br />\
    <img src="styles/legend/mapa2grade_pop_ctba_0_4.png" /> -400 - 0<br />\
    <img src="styles/legend/mapa2grade_pop_ctba_0_5.png" /> 0 - 400<br />\
    <img src="styles/legend/mapa2grade_pop_ctba_0_6.png" /> 400 - 800<br />\
    <img src="styles/legend/mapa2grade_pop_ctba_0_7.png" /> 800 - 1200<br />\
    <img src="styles/legend/mapa2grade_pop_ctba_0_8.png" /> 1200 - 1600<br />\
    <img src="styles/legend/mapa2grade_pop_ctba_0_9.png" /> 1600 - 2000<br />\
    <img src="styles/legend/mapa2grade_pop_ctba_0_10.png" /> 2000 - 2400<br />\
    <img src="styles/legend/mapa2grade_pop_ctba_0_11.png" /> 2400+ novos habitantes<br />' });

lyr_mapa2grade_pop_ctba_0.setVisible(true);
var layersList = [lyr_mapa2grade_pop_ctba_0];
lyr_mapa2grade_pop_ctba_0.set('fieldAliases', {'fid': 'fid', '2022_pop_g': '2022_pop_g', '2010_pop_g': '2010_pop_g', 'pop 2022-2010': 'pop 2022-2010', });
lyr_mapa2grade_pop_ctba_0.set('fieldImages', {'fid': '', '2022_pop_g': '', '2010_pop_g': '', 'pop 2022-2010': '', });
lyr_mapa2grade_pop_ctba_0.set('fieldLabels', {'fid': 'no label', '2022_pop_g': 'header label - visible with data', '2010_pop_g': 'header label - visible with data', 'pop 2022-2010': 'header label - visible with data', });
lyr_mapa2grade_pop_ctba_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});