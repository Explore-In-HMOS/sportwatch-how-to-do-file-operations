import file from '@system.file';
import app from '@system.app';

export default {
    data: {
        srcUri: 'internal://app/testFiles1',
        dstUri: 'internal://app/testFiles2',
        copySrcUri: 'internal://app/file.txt',
        copyDstUri: 'internal://app/file_copy.txt',
        deleteUri: 'internal://app/my_file',
        listUri: 'internal://app/pic',
        getUri: 'internal://app/file',
        recursive: false,
        accessUri: 'internal://app/test',
        mkdirUri: 'internal://app/test_directory',
        mkdirRecursive: false,
        rmdirUri: 'internal://app/test_directory',
        rmdirRecursive: false,
        writeTextUri: 'internal://app/test.txt',
        textContent: 'Text that just for test.',
        appendText: false,
        readTextUri: 'internal://app/text.txt',
        writeBufferUri: 'internal://app/test',
        bufferPosition: 0,
        readBufferUri: 'internal://app/test',
        readPosition: 10,
        readLength: 200,
        outputMessage: 'Initializing file system...',
        showToast: true,
        toastMessage: 'Setting up files and directories...',
        toastType: 'toast-info',
        toastTimer: null
    },

    onInit() {
        this.initializeFileSystem();
    },

    showToastMessage(message, type, duration = 2500) {
        this.toastMessage = message;
        this.toastType = type;
        this.showToast = true;

        if (this.toastTimer) {
            clearTimeout(this.toastTimer);
        }

        this.toastTimer = setTimeout(() => {
            this.showToast = false;
        }, duration);
    },

    initializeFileSystem() {
        const uris = [
            { uri: 'internal://app/pic', type: 'mkdir' },
            { uri: 'internal://app/testFiles1', text: 'Content of testFiles1' },
            { uri: 'internal://app/file.txt', text: 'Original file content' },
            { uri: 'internal://app/pic/list1.txt', text: 'Original file content' },
            { uri: 'internal://app/my_file', text: 'File to be deleted' },
            { uri: 'internal://app/text.txt', text: 'Sample text content for reading' },
            { uri: 'internal://app/file', text: 'File for info testing' }
        ];

        let completed = 0;
        const total = uris.length;

        const checkCompletion = () => {
            if (++completed === total) {
                this.showToastMessage('All files and directories created successfully!', 'toast-success', 3000);
                this.outputMessage = 'File system ready! All test files and directories have been created.';
            }
        };

        uris.forEach(item => {
            if (item.type === 'mkdir') {
                file.mkdir({
                    uri: item.uri,
                    recursive: false,
                    success: checkCompletion,
                    fail: checkCompletion
                });
            } else {
                file.writeText({
                    uri: item.uri,
                    text: item.text,
                    success: checkCompletion,
                    fail: checkCompletion
                });
            }
        });
    },
    toggleRecursive(e) {
        this.recursive = e.checked;
    },
    toggleMkdirRecursive(e) {
        this.mkdirRecursive = e.checked;
    },
    toggleRmdirRecursive(e) {
        this.rmdirRecursive = e.checked;
    },
    toggleAppendText(e) {
        this.appendText = e.checked;
    },

    closeToast() {
        this.showToast = false;
    },

    moveFile() {
        file.move({
            srcUri: this.srcUri,
            dstUri: this.dstUri,
            success: (uri) => {
                this.outputMessage = 'Move success! URI: ' + uri;
                this.showToastMessage('File moved successfully!', 'toast-success');
            },
            fail: (data, code) => {
                this.outputMessage = 'Move failed! Code: ' + code + ', Data: ' + data;
                this.showToastMessage(this.outputMessage, 'toast-error');
            }
        });
    },

    copyFile() {
        file.copy({
            srcUri: this.copySrcUri,
            dstUri: this.copyDstUri,
            success: (uri) => {
                this.outputMessage = 'Copy success! URI: ' + uri;
                this.showToastMessage(this.outputMessage, 'toast-success');
            },
            fail: (data, code) => {
                this.outputMessage = 'Copy failed! Code: ' + code + ', Data: ' + data;
                this.showToastMessage(this.outputMessage, 'toast-error');
            }
        });
    },

    deleteFile() {
        file.delete({
            uri: this.deleteUri,
            success: () => {
                this.outputMessage = 'Delete success!';
                this.showToastMessage(this.outputMessage, 'toast-success');
            },
            fail: (data, code) => {
                this.outputMessage = 'Delete failed! Code: ' + code + ', Data: ' + data;
                this.showToastMessage(this.outputMessage, 'toast-error');

            }
        });
    },

    listFiles() {
        file.list({
            uri: this.listUri,
            success: (data) => {
                this.outputMessage = 'Files: ' + JSON.stringify(data);
                this.showToastMessage(this.outputMessage, 'toast-success');

            },
            fail: (data, code) => {
                this.outputMessage = 'List failed! Code: ' + code + ', Data: ' + data;
                this.showToastMessage(this.outputMessage, 'toast-error');
            }
        });
    },

    getFileInfo() {
        file.get({
            uri: this.getUri,
            recursive: this.recursive,
            success: (data) => {
                this.outputMessage = 'File Info: ' + JSON.stringify(data);
                this.showToastMessage(this.outputMessage, 'toast-success');
            },
            fail: (data, code) => {
                this.outputMessage = 'Get failed! Code: ' + code + ', Data: ' + data;
                this.showToastMessage(this.outputMessage, 'toast-error');
            }
        });
    },

    checkAccess() {
        file.access({
            uri: this.accessUri,
            success: () => {
                this.outputMessage = 'Access check success! File/Dir exists.';
                this.showToastMessage(this.outputMessage, 'toast-success');

            },
            fail: (data, code) => {
                this.outputMessage = 'Access failed! Code: ' + code + ', Data: ' + data;
                this.showToastMessage(this.outputMessage, 'toast-error');

            }
        });
    },

    makeDirectory() {
        file.mkdir({
            uri: this.mkdirUri,
            recursive: this.mkdirRecursive,
            success: () => {
                this.outputMessage = 'Directory created successfully!';
                this.showToastMessage(this.outputMessage, 'toast-success');

            },
            fail: (data, code) => {
                this.outputMessage = 'Mkdir failed! Code: ' + code + ', Data: ' + data;
                this.showToastMessage(this.outputMessage, 'toast-error');

            }
        });
    },

    removeDirectory() {
        file.rmdir({
            uri: this.rmdirUri,
            recursive: this.rmdirRecursive,
            success: () => {
                this.outputMessage = 'Directory removed successfully!';
                this.showToastMessage(this.outputMessage, 'toast-success');
            },
            fail: (data, code) => {
                this.outputMessage = 'Rmdir failed! Code: ' + code + ', Data: ' + data;
                this.showToastMessage(this.outputMessage, 'toast-error');

            }
        });
    },

    writeText() {
        file.writeText({
            uri: this.writeTextUri,
            text: this.textContent,
            append: this.appendText,
            success: () => {
                this.outputMessage = 'Text written successfully!';
                this.showToastMessage(this.outputMessage, 'toast-success');
            },
            fail: (data, code) => {
                this.outputMessage = 'Write text failed! Code: ' + code + ', Data: ' + data;
                this.showToastMessage(this.outputMessage, 'toast-error');

            }
        });
    },

    readText() {
        file.readText({
            uri: this.readTextUri,
            success: (data) => {
                this.outputMessage = 'Text read: ' + data.text;
                this.showToastMessage(this.outputMessage, 'toast-success');
            },
            fail: (data, code) => {
                this.outputMessage = 'Read text failed! Code: ' + code + ', Data: ' + data;
                this.showToastMessage(this.outputMessage, 'toast-error');
            }
        });
    },

    writeArrayBuffer() {
        file.writeArrayBuffer({
            uri: this.writeBufferUri,
            buffer: new Uint8Array(8),
            position: this.bufferPosition,
            success: () => {
                this.outputMessage = 'Buffer written successfully!';
                this.showToastMessage(this.outputMessage, 'toast-success');
            },
            fail: (data, code) => {
                this.outputMessage = 'Write buffer failed! Code: ' + code + ', Data: ' + data;
                this.showToastMessage(this.outputMessage, 'toast-error');

            }
        });
    },

    readArrayBuffer() {
        file.readArrayBuffer({
            uri: this.readBufferUri,
            position: this.readPosition,
            length: this.readLength,
            success: (data) => {
                this.outputMessage = 'Buffer read: ' + data.buffer;
                this.showToastMessage(this.outputMessage, 'toast-success');
            },
            fail: (data, code) => {
                this.outputMessage = 'Read buffer failed! Code: ' + code + ', Data: ' + data;
                this.showToastMessage(this.outputMessage, 'toast-error');
            }
        });
    },
    appClose(e) {
        if (e.direction == 'right') {
            app.terminate();
        }
    }
};