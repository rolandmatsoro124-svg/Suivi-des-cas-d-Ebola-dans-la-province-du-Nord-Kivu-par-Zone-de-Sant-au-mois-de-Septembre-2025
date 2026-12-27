var wms_layers = [];

var format_Zone_Sante_NordKivu_0 = new ol.format.GeoJSON();
var features_Zone_Sante_NordKivu_0 = format_Zone_Sante_NordKivu_0.readFeatures(json_Zone_Sante_NordKivu_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zone_Sante_NordKivu_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zone_Sante_NordKivu_0.addFeatures(features_Zone_Sante_NordKivu_0);
var lyr_Zone_Sante_NordKivu_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zone_Sante_NordKivu_0, 
                style: style_Zone_Sante_NordKivu_0,
                popuplayertitle: 'Zone_Sante_Nord-Kivu',
                interactive: true,
                title: '<img src="styles/legend/Zone_Sante_NordKivu_0.png" /> Zone_Sante_Nord-Kivu'
            });

lyr_Zone_Sante_NordKivu_0.setVisible(true);
var layersList = [lyr_Zone_Sante_NordKivu_0];
lyr_Zone_Sante_NordKivu_0.set('fieldAliases', {'zonesante': 'zonesante', 'Cas_confir': 'Cas_confir', 'Déces_Enr': 'Déces_Enr', 'Cas_gueris': 'Cas_gueris', });
lyr_Zone_Sante_NordKivu_0.set('fieldImages', {'zonesante': 'TextEdit', 'Cas_confir': 'TextEdit', 'Déces_Enr': 'TextEdit', 'Cas_gueris': 'TextEdit', });
lyr_Zone_Sante_NordKivu_0.set('fieldLabels', {'zonesante': 'header label - always visible', 'Cas_confir': 'header label - always visible', 'Déces_Enr': 'header label - always visible', 'Cas_gueris': 'header label - always visible', });
lyr_Zone_Sante_NordKivu_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});