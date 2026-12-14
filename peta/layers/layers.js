var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM DE',
    'type': 'base',
    source: new ol.source.XYZ({
        url: 'http://tile.openstreetmap.de/tiles/osmde/{z}/{x}/{y}.png',
        attributions: [new ol.Attribution({html: '&copy; <a href="http://openstreetmap.org">OpenStreetMap</a> contributors,<a href="http://creativecommons.org/licenses/by-sa/2.0/">CC-BY-SA</a>'})]
    })
})
]
});
var format_Peta2026_0 = new ol.format.GeoJSON();
var features_Peta2026_0 = format_Peta2026_0.readFeatures(json_Peta2026_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Peta2026_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Peta2026_0.addFeatures(features_Peta2026_0);var lyr_Peta2026_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Peta2026_0, 
                style: style_Peta2026_0,
    title: 'Peta 2026<br />\
    <img src="styles/legend/Peta2026_0_0.png" />  34779 - 53225 <br />\
    <img src="styles/legend/Peta2026_0_1.png" />  53225 - 71672 <br />\
    <img src="styles/legend/Peta2026_0_2.png" />  71672 - 90118 <br />'
        });

lyr_Peta2026_0.setVisible(true);
var layersList = [baseLayer,lyr_Peta2026_0];
lyr_Peta2026_0.set('fieldAliases', {'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', 'JP_2025': 'JP_2025', 'LPP_2025': 'LPP_2025', 'KP_2025': 'KP_2025', 'RJK_2025': 'RJK_2025', 'JP_2026': 'JP_2026', 'LPP_2026': 'LPP_2026', 'KP_2026': 'KP_2026', 'RJK_2026': 'RJK_2026', });
lyr_Peta2026_0.set('fieldImages', {'WADMKC': 'TextEdit', 'WADMKK': 'TextEdit', 'JP_2025': 'TextEdit', 'LPP_2025': 'TextEdit', 'KP_2025': 'TextEdit', 'RJK_2025': 'TextEdit', 'JP_2026': 'TextEdit', 'LPP_2026': 'TextEdit', 'KP_2026': 'TextEdit', 'RJK_2026': 'TextEdit', });
lyr_Peta2026_0.set('fieldLabels', {'WADMKC': 'inline label', 'WADMKK': 'no label', 'JP_2025': 'inline label', 'LPP_2025': 'inline label', 'KP_2025': 'inline label', 'RJK_2025': 'inline label', 'JP_2026': 'inline label', 'LPP_2026': 'inline label', 'KP_2026': 'inline label', 'RJK_2026': 'inline label', });
lyr_Peta2026_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});