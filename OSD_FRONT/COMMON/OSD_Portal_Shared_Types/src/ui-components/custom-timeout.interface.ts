export interface CustomTimeoutHookProps {
    callback?: () => void;
    cancelCallback?: () => void;
    timeout?: number
}