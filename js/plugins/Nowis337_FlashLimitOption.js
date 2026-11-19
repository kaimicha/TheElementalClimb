//==================================
/*:
 * @target MZ
* @plugindesc v1.0 Flash Limit Options Plugin
 * @author Nowis-337
 * 
 * 
 * @param intensityThreshold
 * @desc Flashes equal or above this level will be toned down (0-255).
 * @text Intensity Threshold
 * @type number
 * @max 255
 * @min 0
 * @default 100
 * 
 * @param adjustedLevel
 * @desc Level at which flashes would be toned down to (0-255).
 * @text Adjusted Intensity Level
 * @type number
 * @max 255
 * @min 0
 * @default 30
 * 
 * 
 * @param menuName
 * @desc Name added to options menu.
 * @text Options Menu Name
 * @type text
 * @default Limit Screen Flash
 * 
 * @help Nowis337_FlashLimitOption.js
 *
 * - This plugin adds the choice to tone down flashing effects
 *   in the options menu.
 * - All screen flashes with the intensisty equal or above the
 *   set 'Intensity Threshold' will be toned down to the
 *   'Adjusted Intensity Level'.
 * - You can change the name of the option menu item with
 *   'Options Menu Name'.
 * 
 * ============================================================================
 * Free to use in non-commercial and commercial projects!
 * Please credit Nowis-337
 * ============================================================================
 * 
 * Version 1.0 - 12/8/2022 - Finished plugin. Hope it works!
 */

var Nowis337_FlashLimitOption = {};

Nowis337_FlashLimitOption._intensityThreshold = Number(PluginManager.parameters("Nowis337_FlashLimitOption")["intensityThreshold"]);
Nowis337_FlashLimitOption._adjustedLevel = Number(PluginManager.parameters("Nowis337_FlashLimitOption")["adjustedLevel"]);
Nowis337_FlashLimitOption._menuName = PluginManager.parameters("Nowis337_FlashLimitOption")["menuName"];

// ConfigManager
//====================================================

const Nowis337_FlashLimitOption_ConfigManager_makeData = ConfigManager.makeData;
ConfigManager.makeData = function() {
    let config1 = Nowis337_FlashLimitOption_ConfigManager_makeData.call(this);
    config1.limitFlash = this.limitFlash;
    return config1;
};

const Nowis337_FlashLimitOption_ConfigManager_applyData = ConfigManager.applyData;
ConfigManager.applyData = function(config) {
    Nowis337_FlashLimitOption_ConfigManager_applyData.call(this, config);
    this.limitFlash = this.readFlag(config, "limitFlash", false);
};


// Scene_Options
//=====================================================

const Nowis337_FlashLimitOption_Scene_Options_prototype_maxCommands = Scene_Options.prototype.maxCommands
Scene_Options.prototype.maxCommands = function() {
    return Nowis337_FlashLimitOption_Scene_Options_prototype_maxCommands.call(this)+1;

};


// Window_Options

const Nowis337_FlashLimitOption_Window_Option_prototype_addGeneralOptions = Window_Options.prototype.addGeneralOptions;
Window_Options.prototype.addGeneralOptions = function() {
    Nowis337_FlashLimitOption_Window_Option_prototype_addGeneralOptions.call(this);
    this.addCommand(Nowis337_FlashLimitOption._menuName, "limitFlash");
};


const Nowis337_FlashLimitOption_Game_SCreen_prototype_startFlash = Game_Screen.prototype.startFlash;
Game_Screen.prototype.startFlash = function(color, duration) {
    let array = color;
    if(ConfigManager.limitFlash){
        if(array[3] >= Nowis337_FlashLimitOption._intensityThreshold){
            array[3] = Nowis337_FlashLimitOption._adjustedLevel;
        };
    };
    Nowis337_FlashLimitOption_Game_SCreen_prototype_startFlash.call(this, array, duration);
    
};