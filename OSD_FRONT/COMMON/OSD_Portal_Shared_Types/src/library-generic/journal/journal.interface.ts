import {
    JournalAccountingMapControllerInterface,
    JournalAccountingMapInterface,
    JournalBookControllerInterface,
    JournalBookInterface,
    JournalEntriesControllerInterface,
    JournalEntriesInterface,
    JournalSettingControllerInterface,
    JournalSettingInterface
} from ".";

export interface JournalControllerInterface extends
    JournalEntriesControllerInterface,
    JournalAccountingMapControllerInterface,
    JournalBookControllerInterface,
    JournalSettingControllerInterface { }

export interface JournalInterface extends
    JournalEntriesInterface,
    JournalBookInterface,
    JournalSettingInterface,
    JournalAccountingMapInterface { }
