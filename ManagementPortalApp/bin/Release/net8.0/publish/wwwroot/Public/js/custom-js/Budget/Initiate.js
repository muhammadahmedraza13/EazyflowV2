var instanceid = 0;
$(document).ready(function () {
    instanceid = GetParameterValues('instanceid') ?? 0;
    LoadViewMyRequest(instanceid);
    $("#intiateform").on("click", ".savebutton", function () {
        mynextsetp(this);
    });
    document.addEventListener('click', function (e) {
        const card = e.target.closest('.flip-card');
        if (card && document.body.contains(card)) {
            card.classList.toggle('hover');
        }
    });
});
async function LoadViewMyRequest(instanceid) {
    await GetFormsByInstanceId($('#workflow').val(), instanceid, "appendForm", "intiate");
    GetBudgetDetailByInstanceId(instanceid);
    getWorkflowLog(instanceid);
    GetWorkflowAction($('#workflow').val(), instanceid, "intiateform");
}

function mynextsetp(btn) {
    var save = $(btn).attr('data-save') === "true";
    var move = $(btn).attr('data-move') === "true";
    var actionId = $(btn).attr('data-id');

    if (save && move) {
        Swal.fire({
            title: 'Do you want to save?',
            showDenyButton: true,
            showCancelButton: false,
            confirmButtonText: 'Yes',
            denyButtonText: 'No',
        }).then((result) => {
            if (result.isConfirmed) {
                var Data = $('#intiateform').serialize();
                new APICALL(GetGlobalURL('Base', 'SaveInitiateRequest'), 'POST', Data, false, false, 'application/x-www-form-urlencoded').FETCH((result, error) => {
                    if (result) {
                        var workflowMove = {
                            instanceid: result.data[0].instanceid,
                            actionid: actionId,
                            comment: $("#remarks").val()
                        };
                        var urlEncodedData = Object.keys(workflowMove)
                            .map(key => encodeURIComponent(key) + '=' + encodeURIComponent(workflowMove[key] ?? ''))
                            .join('&');

                        new APICALL(GetGlobalURL('Base', 'MoveWorkflow'), 'POST', urlEncodedData, false, false, 'application/x-www-form-urlencoded').FETCH((result, error) => {
                            if (result) {
                                Swal.fire({
                                    icon: 'success',
                                    title: 'Success...',
                                    text: 'Workflow moved successfully!',
                                    timer: 2000,
                                    showConfirmButton: false
                                }).then(() => {
                                    const defaultForm = document.getElementById("defaultform").value;
                                    window.location.href = "/" + defaultForm;
                                });
                            }
                            if (error) {
                                Swal.fire({
                                    icon: 'error',
                                    title: 'Error...',
                                    text: error.data.responseText,
                                });
                            }
                        });

                    }
                    if (error) {
                        Swal.fire({
                            icon: 'error',
                            title: 'Error...',
                            text: error.data.responseText,
                        });
                    }
                });
            }
        });

    }
    else if (save) {
        SaveInitiateRequest();
    }
    else if (move) {
        MoveMyRequest(actionId);
    }
}


function SaveInitiateRequest() {


    Swal.fire({
        title: 'Do you want to save?',
        showDenyButton: true,
        showCancelButton: false,
        confirmButtonText: 'Yes',
        denyButtonText: 'No',
    }).then((result) => {
        if (result.isConfirmed) {

            var Data = $('#intiateform').serialize();
            new APICALL(GetGlobalURL('Base', 'SaveInitiateRequest'), 'POST', Data, false, false, 'application/x-www-form-urlencoded').FETCH((result, error) => {

                if (result) {
                    Swal.fire({
                        icon: 'success',
                        title: 'Success...',
                        text: 'Saved Successfully!',
                        timer: 2000,
                        showConfirmButton: false
                    }).then(() => {
                        const defaultForm = document.getElementById("defaultform").value;
                        window.location.href = "/" + defaultForm;
                    });
                }
                if (error) {
                    Swal.fire({
                        icon: 'error',
                        title: 'Error...',
                        text: error.data.responseText,
                        footer: ''
                    });
                }
            });
        }
    });
}
function MoveMyRequest(actionId) {

    Swal.fire({
        title: 'Do you want to move the workflow?',
        showDenyButton: true,
        showCancelButton: false,
        confirmButtonText: 'Yes',
        denyButtonText: 'No',
    }).then((result) => {
        if (result.isConfirmed) {
            var workflowMove = {
                instanceid: instanceid,
                actionid: actionId,
                comment: $("#remarks").val()
            };
            var urlEncodedData = Object.keys(workflowMove)
                .map(key => encodeURIComponent(key) + '=' + encodeURIComponent(workflowMove[key] ?? ''))
                .join('&');

            new APICALL(GetGlobalURL('Base', 'MoveWorkflow'), 'POST', urlEncodedData, false, false, 'application/x-www-form-urlencoded').FETCH((result, error) => {
                if (result) {
                    Swal.fire({
                        icon: 'success',
                        title: 'Success...',
                        text: 'Workflow moved successfully!',
                        timer: 2000, 
                        showConfirmButton: false
                    }).then(() => {
                        const defaultForm = document.getElementById("defaultform").value;
                        window.location.href = "/" + defaultForm;
                    });
                }
                if (error) {
                    Swal.fire({
                        icon: 'error',
                        title: 'Error...',
                        text: error.data.responseText,
                    });
                }
            });
        }
    });
}

function GetBudgetDetailByInstanceId(instanceid) {
    new APICALL(GetGlobalURL('Base', 'GetBudgetDetailByInstanceId') + '?instanceid=' + instanceid, 'GET', '', false).FETCH((result, error) => {

        if (result) {
            if (result.data != null && result.data.length > 0 ) {

                try {
                    const data = result.data;

                    $('#Department').val(data[0].dept ?? '');
                    $('#Purpose').val(data[0].purpose ?? '');
                    $('#EstimatedAmount').val(data[0].estimatedamount ?? '');
                    let date = new Date(data[0].requiredby);
                    let formatted = date.toISOString().split('T')[0];
                    $('#RequiredBy').val(formatted);
                    $('#Priority').val(data[0].priority ?? '');
                }
                catch (ex) {
                    console.error(ex);
                };

            }
        }
        if (error) {

            Swal.fire({
                icon: 'error',
                title: 'Error...',
                text: error.data.responseText,
                footer: ''
            });
        }
    });
}

function DoEmptyFields() {
    $('#Department').val('');
    $('#Purpose').val('');
    $('#EstimatedAmount').val('');
    $('#RequiredBy').val('');
    $('#Priority').val('');
    $('#bloombergcode').val('');
}
